import fs from 'node:fs'
import path from 'node:path'
import { revalidatePath, revalidateTag, unstable_cache } from 'next/cache'
import { prisma } from './prisma.js'
import { parseCsv } from './csv.js'
import { normalizeWhitespace, slugify } from './slug.js'

// Some department records legitimately store a nested path (e.g. a child
// department under a parent folder, like
// 'institute-of-advanced-paediatrics/neonatology') to match its real frontend
// route. The shared slugify() treats '/' as just another separator and would
// collapse it into a hyphen, silently corrupting a nested slug on save. This
// slugifies each '/'-separated segment independently and rejoins them, so a
// plain root-level slug (no '/') behaves exactly as before.
function slugifyDepartmentSlug(value) {
  return normalizeWhitespace(value)
    .split('/')
    .map((segment) => slugify(segment))
    .filter(Boolean)
    .join('/')
}

const DOCTORS_CSV_PATH = path.join(process.cwd(), 'rela-doctors-data.csv')
const DEPARTMENT_COLUMN_INDEX = 2 // Column C: Department
const FIRST_DEPARTMENT_ID = 1001
const MAX_ID_ASSIGN_ATTEMPTS = 5

const PUBLIC_DEPARTMENTS_REVALIDATE_SECONDS = 3600
const HOMEPAGE_DEPARTMENTS_MAX = 30
const HOMEPAGE_COE_MAX = 10

function revalidateDepartmentCaches() {
  revalidateTag('departments')
  revalidateTag('doctors') // doctor listings/cards embed department & speciality names
  revalidatePath('/doctors')
  revalidatePath('/') // homepage reads showInHomepage/centerOfExcellence
}

export function extractDepartmentNamesFromCsv(csvText) {
  const { rows } = parseCsv(csvText)
  const seen = new Map()

  for (const row of rows) {
    const cell = row[DEPARTMENT_COLUMN_INDEX] ?? ''

    for (const rawName of cell.split(',')) {
      const name = normalizeWhitespace(rawName)
      if (!name) continue

      const key = name.toLowerCase()
      if (!seen.has(key)) seen.set(key, name)
    }
  }

  return [...seen.values()]
}

export async function getNextDepartmentId() {
  const result = await prisma.department.aggregate({ _max: { departmentId: true } })
  const currentMax = result._max.departmentId

  return currentMax && currentMax >= FIRST_DEPARTMENT_ID ? currentMax + 1 : FIRST_DEPARTMENT_ID
}

export async function getNextDepartmentSortOrder() {
  const result = await prisma.department.aggregate({ _max: { sortOrder: true } })
  const currentMax = result._max.sortOrder

  return currentMax === null || currentMax === undefined ? 0 : currentMax + 1
}

export async function createDepartment(name) {
  const cleanName = normalizeWhitespace(name)
  const nameNormalized = cleanName.toLowerCase()

  for (let attempt = 0; attempt < MAX_ID_ASSIGN_ATTEMPTS; attempt++) {
    const departmentId = await getNextDepartmentId()
    const sortOrder = await getNextDepartmentSortOrder()

    try {
      return await prisma.department.create({
        data: { departmentId, name: cleanName, nameNormalized, sortOrder },
      })
    } catch (error) {
      const isUniqueConflict = error?.code === 'P2002'
      const conflictsOnDepartmentId = error?.meta?.target?.includes?.('departmentId')
      if (isUniqueConflict && conflictsOnDepartmentId && attempt < MAX_ID_ASSIGN_ATTEMPTS - 1) {
        continue
      }
      throw error
    }
  }

  throw new Error(`Could not assign a unique department ID after ${MAX_ID_ASSIGN_ATTEMPTS} attempts`)
}

export async function importDepartmentsFromCsv() {
  const csvText = fs.readFileSync(DOCTORS_CSV_PATH, 'utf8')
  const names = extractDepartmentNamesFromCsv(csvText)

  const existing = await prisma.department.findMany({ select: { nameNormalized: true } })
  const existingKeys = new Set(existing.map((d) => d.nameNormalized))

  const toCreate = names.filter((name) => !existingKeys.has(name.toLowerCase()))

  let nextId = await getNextDepartmentId()
  let nextSortOrder = await getNextDepartmentSortOrder()
  const createdNow = new Set()
  let created = 0

  for (const name of toCreate) {
    const nameNormalized = name.toLowerCase()
    if (createdNow.has(nameNormalized)) continue

    await prisma.department.create({
      data: { departmentId: nextId, name, nameNormalized, sortOrder: nextSortOrder },
    })

    createdNow.add(nameNormalized)
    nextId++
    nextSortOrder++
    created++
  }

  return {
    totalInCsv: names.length,
    created,
    skippedExisting: names.length - created,
  }
}

export async function listDepartments({ search = '' } = {}) {
  const trimmed = search.trim()

  return prisma.department.findMany({
    where: trimmed ? { name: { contains: trimmed, mode: 'insensitive' } } : undefined,
    orderBy: { name: 'asc' },
    select: { departmentId: true, name: true },
  })
}

// Cached variant for public, unfiltered use only (e.g. the doctors page's department
// dropdown). Admin call sites keep calling listDepartments() directly so live search
// results are never served from a shared cache.
const cachedListAllDepartments = unstable_cache(() => listDepartments(), ['departments-public-list'], {
  tags: ['departments'],
  revalidate: 3600,
})

export async function getPublicDepartmentList() {
  return cachedListAllDepartments()
}

async function getDepartmentBySlugPublicUncached(slug) {
  return prisma.department.findUnique({
    where: { slug },
    select: { id: true, departmentId: true, name: true, slug: true },
  })
}

const cachedGetDepartmentBySlugPublic = unstable_cache(getDepartmentBySlugPublicUncached, ['department-public-by-slug'], {
  tags: ['departments'],
  revalidate: PUBLIC_DEPARTMENTS_REVALIDATE_SECONDS,
})

export async function getDepartmentBySlugPublic(slug) {
  return cachedGetDepartmentBySlugPublic(slug)
}

async function ensureUniqueDepartmentSlug(baseSlug, excludeId = null) {
  let candidate = baseSlug || 'department'
  let suffix = 2

  for (;;) {
    const existing = await prisma.department.findUnique({ where: { slug: candidate } })
    if (!existing || existing.id === excludeId) return candidate
    candidate = `${baseSlug}-${suffix}`
    suffix++
  }
}

export async function listDepartmentsAdmin({ search = '', page = 1, pageSize = 20 } = {}) {
  const trimmedSearch = search.trim()
  const where = trimmedSearch ? { name: { contains: trimmedSearch, mode: 'insensitive' } } : undefined

  const [total, departments] = await Promise.all([
    prisma.department.count({ where }),
    prisma.department.findMany({
      where,
      orderBy: { name: 'asc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        departmentId: true,
        name: true,
        slug: true,
        icon: true,
        showInHomepage: true,
        centerOfExcellence: true,
        _count: { select: { symptoms: true } },
      },
    }),
  ])

  return {
    departments: departments.map((d) => ({ ...d, symptomCount: d._count.symptoms, _count: undefined })),
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  }
}

export async function getDepartmentByIdAdmin(id) {
  const department = await prisma.department.findUnique({
    where: { id },
    include: { symptoms: { orderBy: { sortOrder: 'asc' } } },
  })
  if (!department) return null

  return {
    ...department,
    slug: department.slug || slugify(department.name),
    symptoms: department.symptoms.map((s) => s.name),
  }
}

function validateDepartmentInput(input) {
  const errors = []
  if (!normalizeWhitespace(input.name)) errors.push('Department name is required')
  if (!normalizeWhitespace(input.slug)) errors.push('Slug is required')
  for (const symptom of input.symptoms ?? []) {
    if (!normalizeWhitespace(symptom)) errors.push('Symptoms cannot be empty')
  }
  return errors
}

async function assertNameNotDuplicate(name, excludeId = null) {
  const nameNormalized = normalizeWhitespace(name).toLowerCase()
  const existing = await prisma.department.findUnique({ where: { nameNormalized } })
  if (existing && existing.id !== excludeId) {
    throw new Error(`A department named "${normalizeWhitespace(name)}" already exists`)
  }
}

function dedupeSymptoms(symptoms) {
  const seen = new Map()
  for (const raw of symptoms ?? []) {
    const name = normalizeWhitespace(raw)
    if (!name) continue
    const key = name.toLowerCase()
    if (!seen.has(key)) seen.set(key, name)
  }
  return [...seen.values()]
}

const DEPARTMENT_ICONS_DIR = path.join(process.cwd(), 'public', 'uploads', 'departments')

// Keeps an uploaded icon's filename on disk in sync with slugify(departmentName),
// matching the convention used for Department.slug. Renames the file in place
// (never copies) and returns the updated '/uploads/departments/...' path, or the
// original iconPath unchanged if there's nothing to rename or renaming isn't safe.
function normalizeDepartmentIcon(iconPath, departmentName) {
  if (!iconPath) return iconPath

  const match = iconPath.match(/^\/uploads\/departments\/([^/]+)$/)
  if (!match) return iconPath

  const currentFilename = match[1]
  const base = slugify(departmentName)
  if (!base) return iconPath

  const newFilename = `${base}${path.extname(currentFilename)}`
  if (newFilename === currentFilename) return iconPath

  const srcPath = path.join(DEPARTMENT_ICONS_DIR, currentFilename)
  const destPath = path.join(DEPARTMENT_ICONS_DIR, newFilename)
  if (!fs.existsSync(srcPath) || fs.existsSync(destPath)) return iconPath

  fs.renameSync(srcPath, destPath)
  return `/uploads/departments/${newFilename}`
}

export async function createDepartmentAdmin(input) {
  const errors = validateDepartmentInput(input)
  if (errors.length > 0) {
    const error = new Error(errors.join('; '))
    error.validation = errors
    throw error
  }

  await assertNameNotDuplicate(input.name)

  const slug = await ensureUniqueDepartmentSlug(slugifyDepartmentSlug(input.slug))
  const departmentId = await getNextDepartmentId()
  const sortOrder = await getNextDepartmentSortOrder()
  const symptoms = dedupeSymptoms(input.symptoms)
  const name = normalizeWhitespace(input.name)
  const icon = normalizeDepartmentIcon(input.icon || null, name)

  const department = await prisma.department.create({
    data: {
      departmentId,
      sortOrder,
      name,
      nameNormalized: name.toLowerCase(),
      slug,
      icon: icon || null,
      symptoms: { create: symptoms.map((name, index) => ({ name, sortOrder: index })) },
    },
  })

  revalidateDepartmentCaches()

  return department
}

export async function updateDepartmentAdmin(id, input) {
  const errors = validateDepartmentInput(input)
  if (errors.length > 0) {
    const error = new Error(errors.join('; '))
    error.validation = errors
    throw error
  }

  await assertNameNotDuplicate(input.name, id)

  const existing = await prisma.department.findUnique({ where: { id } })
  if (!existing) throw new Error('Department not found')

  const requestedSlug = slugifyDepartmentSlug(input.slug)
  const slug =
    requestedSlug === existing.slug ? existing.slug : await ensureUniqueDepartmentSlug(requestedSlug, id)

  const symptoms = dedupeSymptoms(input.symptoms)
  const name = normalizeWhitespace(input.name)
  const icon = input.icon !== undefined ? normalizeDepartmentIcon(input.icon || null, name) : undefined

  await prisma.$transaction([
    prisma.departmentSymptom.deleteMany({ where: { departmentId: id } }),
    prisma.department.update({
      where: { id },
      data: {
        name,
        nameNormalized: name.toLowerCase(),
        slug,
        ...(icon !== undefined ? { icon: icon || null } : {}),
        symptoms: { create: symptoms.map((name, index) => ({ name, sortOrder: index })) },
      },
    }),
  ])

  revalidateDepartmentCaches()

  return prisma.department.findUnique({ where: { id } })
}

async function getHomepageDepartmentCardsUncached() {
  const departments = await prisma.department.findMany({
    where: { showInHomepage: true },
    orderBy: { name: 'asc' },
    take: HOMEPAGE_DEPARTMENTS_MAX,
    select: {
      id: true,
      name: true,
      slug: true,
      icon: true,
      symptoms: { select: { name: true }, orderBy: { sortOrder: 'asc' } },
    },
  })

  if (departments.length === 0) return []

  const doctors = await prisma.doctor.findMany({
    where: { specialityId: { in: departments.map((d) => d.id) } },
    select: { slug: true, specialityId: true },
  })

  const doctorSlugBySpeciality = new Map()
  for (const doctor of doctors) {
    if (!doctorSlugBySpeciality.has(doctor.specialityId)) {
      doctorSlugBySpeciality.set(doctor.specialityId, doctor.slug)
    }
  }

  return departments.map((department) => ({
    icon: department.icon || '/assets/images/sample-ceo-icon.svg',
    name: department.name,
    specialities: department.symptoms.map((s) => s.name),
    // No standalone department detail page exists in this app, so this
    // falls back to the doctors directory — the same convention already
    // used by doctorLink below.
    departmentLink: '/doctors',
    doctorLink: doctorSlugBySpeciality.has(department.id)
      ? `/doctor/${doctorSlugBySpeciality.get(department.id)}`
      : '/doctors',
  }))
}

const cachedGetHomepageDepartmentCards = unstable_cache(
  getHomepageDepartmentCardsUncached,
  ['departments-homepage-cards'],
  { tags: ['departments', 'doctors'], revalidate: PUBLIC_DEPARTMENTS_REVALIDATE_SECONDS }
)

export async function getHomepageDepartmentCards() {
  return cachedGetHomepageDepartmentCards()
}

async function getCenterOfExcellenceCardsUncached() {
  const departments = await prisma.department.findMany({
    where: { centerOfExcellence: true },
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    take: HOMEPAGE_COE_MAX,
    select: { name: true, slug: true, icon: true },
  })

  return departments.map((department) => ({
    icon: department.icon || '/assets/images/sample-ceo-icon.svg',
    title: department.name,
    // No standalone department detail page exists in this app.
    link: `/department/${department.slug}`
  }))
}

const cachedGetCenterOfExcellenceCards = unstable_cache(
  getCenterOfExcellenceCardsUncached,
  ['departments-coe-cards'],
  { tags: ['departments'], revalidate: PUBLIC_DEPARTMENTS_REVALIDATE_SECONDS }
)

export async function getCenterOfExcellenceCards() {
  return cachedGetCenterOfExcellenceCards()
}

// Department slugs are plain file-system routes under src/app/department/
// (single segment for a root department, or 'parent/child' for a nested
// child department - the slug already stores the complete path either way).
// This checks that an actual page.js/page.jsx exists for it, so the listing
// never links to a department that has no real frontend page.
function departmentFrontendRouteExists(slug) {
  if (!slug) return false
  const dir = path.join(process.cwd(), 'src', 'app', 'department', ...slug.split('/'))
  return fs.existsSync(path.join(dir, 'page.js')) || fs.existsSync(path.join(dir, 'page.jsx'))
}

// Mirrors departmentFrontendRouteExists, but for the department's own
// '<slug>/team' route specifically - used to decide whether the "Find a
// Doctor" link on the department listing can point straight at that
// department's team page, or must fall back to the generic /doctors page.
function departmentTeamRouteExists(slug) {
  if (!slug) return false
  const dir = path.join(process.cwd(), 'src', 'app', 'department', ...slug.split('/'), 'team')
  return fs.existsSync(path.join(dir, 'page.js')) || fs.existsSync(path.join(dir, 'page.jsx'))
}

export function getDepartmentTeamLink(slug) {
  return departmentTeamRouteExists(slug) ? `/department/${slug}/team` : '/doctors'
}

async function getDepartmentListingCardsUncached() {
  const departments = await prisma.department.findMany({
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    select: {
      name: true,
      slug: true,
      icon: true,
      symptoms: { select: { name: true }, orderBy: { sortOrder: 'asc' } },
    },
  })

  return departments.map((department) => ({
    name: department.name,
    icon: department.icon || '/assets/images/sample-ceo-icon.svg',
    specialities: department.symptoms.map((symptom) => symptom.name),
    departmentLink: departmentFrontendRouteExists(department.slug) ? `/department/${department.slug}/` : null,
    doctorLink: departmentTeamRouteExists(department.slug) ? `/department/${department.slug}/team` : '/doctors',
  }))
}

const cachedGetDepartmentListingCards = unstable_cache(
  getDepartmentListingCardsUncached,
  ['departments-listing-cards'],
  { tags: ['departments'], revalidate: PUBLIC_DEPARTMENTS_REVALIDATE_SECONDS }
)

export async function getDepartmentListingCards() {
  return cachedGetDepartmentListingCards()
}

export async function getDepartmentUsage(id) {
  const [specialityCount, linkedCount] = await Promise.all([
    prisma.doctor.count({ where: { specialityId: id } }),
    prisma.doctorDepartment.count({ where: { departmentId: id } }),
  ])

  const doctorIds = new Set()
  if (specialityCount > 0 || linkedCount > 0) {
    const doctors = await prisma.doctor.findMany({
      where: { OR: [{ specialityId: id }, { departments: { some: { departmentId: id } } }] },
      select: { id: true },
    })
    doctors.forEach((d) => doctorIds.add(d.id))
  }

  return { doctorCount: doctorIds.size }
}

export async function listDepartmentsForRearrangeAdmin() {
  return prisma.department.findMany({
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    select: { id: true, name: true, slug: true, centerOfExcellence: true, showInHomepage: true },
  })
}

export async function reorderDepartmentsAdmin(orderedIds) {
  if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
    throw new Error('orderedIds must be a non-empty array')
  }

  const ids = orderedIds.map((id) => Number(id))
  if (ids.some((id) => !Number.isInteger(id) || id <= 0)) {
    throw new Error('orderedIds must contain valid department IDs')
  }

  if (new Set(ids).size !== ids.length) {
    throw new Error('orderedIds must not contain duplicate department IDs')
  }

  const existing = await prisma.department.findMany({ select: { id: true } })
  const existingIds = new Set(existing.map((department) => department.id))
  const unknown = ids.filter((id) => !existingIds.has(id))
  if (unknown.length > 0) {
    throw new Error(`Unknown department IDs: ${unknown.join(', ')}`)
  }

  if (ids.length !== existingIds.size) {
    throw new Error('The department list has changed since this page was opened. Reload the page and try again.')
  }

  await prisma.$transaction(
    ids.map((id, index) => prisma.department.update({ where: { id }, data: { sortOrder: index } }))
  )

  revalidateDepartmentCaches()
  revalidatePath('/department')

  return listDepartmentsForRearrangeAdmin()
}

const TOGGLEABLE_DEPARTMENT_FIELDS = new Set(['showInHomepage', 'centerOfExcellence'])

export async function toggleDepartmentField(id, field, value) {
  if (!TOGGLEABLE_DEPARTMENT_FIELDS.has(field)) {
    throw new Error(`"${field}" is not a toggleable department field`)
  }

  const department = await prisma.department.update({
    where: { id },
    data: { [field]: Boolean(value) },
    select: { id: true, slug: true, showInHomepage: true, centerOfExcellence: true },
  })

  revalidateDepartmentCaches()

  return department
}

export async function deleteDepartmentAdmin(id) {
  const { doctorCount } = await getDepartmentUsage(id)
  if (doctorCount > 0) {
    throw new Error(
      `This department is referenced by ${doctorCount} doctor${doctorCount === 1 ? '' : 's'} and cannot be deleted. Reassign or remove those doctors from this department first.`
    )
  }

  const deleted = await prisma.department.delete({ where: { id } })
  revalidateDepartmentCaches()
  return deleted
}
