import fs from 'node:fs'
import path from 'node:path'
import { revalidatePath, revalidateTag, unstable_cache } from 'next/cache'
import { prisma } from './prisma.js'
import { parseCsv } from './csv.js'
import { sanitizeRichHtml } from './sanitize-html.js'
import { normalizeWhitespace, slugify } from './slug.js'
import { extractYoutubeVideoId } from './press-content-helpers.js'
import { listArticlesForDoctorLinking } from './articles.js'
import { listMediaArticlesAdmin } from './media-articles.js'
import { listSuccessStoriesAdmin } from './success-stories.js'
import { listExpertTalksAdmin } from './expert-talks.js'

const CONTENT_CARD_FALLBACK_IMAGE = '/assets/images/sample-article-img.png'

function formatContentCardDate(value) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

function resolveContentCardImage({ featureType, featureImage, youtubeUrl }) {
  if (featureType === 'video') {
    const videoId = extractYoutubeVideoId(youtubeUrl)
    return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : CONTENT_CARD_FALLBACK_IMAGE
  }
  return featureImage || CONTENT_CARD_FALLBACK_IMAGE
}

function buildContentCard(item, basePath) {
  return {
    image: resolveContentCardImage(item),
    date: formatContentCardDate(item.publishedAt),
    title: item.title,
    link: `${basePath}/${item.slug}`,
  }
}

const DOCTORS_CACHE_TAG = 'doctors'
const PUBLIC_DOCTORS_REVALIDATE_SECONDS = 3600

function revalidateDoctorPaths(slugs) {
  revalidateTag(DOCTORS_CACHE_TAG)
  revalidatePath('/doctors')
  revalidatePath('/') // homepage reads showInHomepage
  for (const slug of new Set(slugs.filter(Boolean))) {
    revalidatePath(`/doctors/${slug}`)
  }
}

const DOCTORS_CSV_PATH = path.join(process.cwd(), 'rela-doctors-data.csv')
const NAME_COLUMN = 0
const DEPARTMENT_COLUMN = 2
const POSITION_COLUMN = 3
const SLUG_COLUMN = 4

async function ensureUniqueSlug(baseSlug, excludeId = null) {
  let candidate = baseSlug || 'doctor'
  let suffix = 2

  for (;;) {
    const existing = await prisma.doctor.findUnique({ where: { slug: candidate } })
    if (!existing || existing.id === excludeId) return candidate
    candidate = `${baseSlug}-${suffix}`
    suffix++
  }
}

function splitDepartmentNames(cell) {
  return (cell ?? '')
    .split(',')
    .map(normalizeWhitespace)
    .filter(Boolean)
}

async function resolveDepartmentsByName(names) {
  const departments = await prisma.department.findMany({
    select: { id: true, departmentId: true, name: true, nameNormalized: true },
  })
  const byNormalized = new Map(departments.map((d) => [d.nameNormalized, d]))

  const matched = []
  const unmatched = []

  for (const name of names) {
    const found = byNormalized.get(name.toLowerCase())
    if (found) matched.push(found)
    else unmatched.push(name)
  }

  return { matched, unmatched }
}

function parseDoctorsFromCsv(csvText) {
  const { rows } = parseCsv(csvText)

  return rows
    .map((row) => ({
      name: normalizeDoctorNamePrefix(normalizeWhitespace(row[NAME_COLUMN])),
      education: normalizeWhitespace(row[1]),
      departmentNames: splitDepartmentNames(row[DEPARTMENT_COLUMN]),
      position: normalizeWhitespace(row[POSITION_COLUMN]),
      slug: normalizeWhitespace(row[SLUG_COLUMN]).replace(/^\/+/, ''),
    }))
    .filter((doctor) => doctor.name)
}

export async function importDoctorsFromCsv() {
  const csvText = fs.readFileSync(DOCTORS_CSV_PATH, 'utf8')
  const rows = parseDoctorsFromCsv(csvText)

  const report = {
    totalRows: rows.length,
    imported: 0,
    updated: 0,
    skipped: 0,
    unmatchedDepartments: new Set(),
    errors: [],
  }

  for (const row of rows) {
    try {
      if (!row.slug) {
        report.skipped++
        report.errors.push(`${row.name || '(unnamed row)'}: missing slug in CSV`)
        continue
      }

      if (row.departmentNames.length === 0) {
        report.skipped++
        report.errors.push(`${row.name}: missing department in CSV`)
        continue
      }

      const { matched, unmatched } = await resolveDepartmentsByName(row.departmentNames)
      unmatched.forEach((name) => report.unmatchedDepartments.add(name))

      if (matched.length === 0) {
        report.skipped++
        report.errors.push(`${row.name}: no CSV department matched an existing Department record`)
        continue
      }

      const specialityDepartmentNormalized = row.departmentNames[0]?.toLowerCase()
      const speciality =
        matched.find((d) => d.nameNormalized === specialityDepartmentNormalized) ?? matched[0]

      const existing = await prisma.doctor.findUnique({ where: { slug: row.slug } })

      if (existing) {
        await prisma.doctorDepartment.deleteMany({ where: { doctorId: existing.id } })
        await prisma.doctor.update({
          where: { id: existing.id },
          data: {
            name: row.name,
            education: row.education,
            position: row.position,
            specialityId: speciality.id,
            departments: { create: matched.map((d) => ({ departmentId: d.id })) },
          },
        })
        report.updated++
      } else {
        await prisma.doctor.create({
          data: {
            slug: row.slug,
            name: row.name,
            education: row.education,
            position: row.position,
            mainPosition: row.position,
            specialityId: speciality.id,
            departments: { create: matched.map((d) => ({ departmentId: d.id })) },
          },
        })
        report.imported++
      }
    } catch (error) {
      report.skipped++
      report.errors.push(`${row.name || '(unnamed row)'}: ${error.message}`)
    }
  }

  return {
    ...report,
    unmatchedDepartments: [...report.unmatchedDepartments],
  }
}

const doctorCardSelect = {
  id: true,
  slug: true,
  name: true,
  image: true,
  position: true,
  mainPosition: true,
  speciality: { select: { id: true, departmentId: true, name: true } },
  departments: { select: { department: { select: { id: true, departmentId: true, name: true } } } },
}

const doctorDetailSelect = {
  id: true,
  slug: true,
  name: true,
  education: true,
  position: true,
  mainPosition: true,
  image: true,
  speciality: { select: { id: true, departmentId: true, name: true } },
  departments: { select: { department: { select: { id: true, departmentId: true, name: true } } } },
  tabs: { orderBy: { sortOrder: 'asc' }, select: { id: true, heading: true, content: true, sortOrder: true } },
  mediaArticles: {
    select: {
      mediaArticle: {
        select: { id: true, slug: true, title: true, publishedAt: true, featureType: true, featureImage: true, youtubeUrl: true },
      },
    },
  },
  successStories: {
    select: {
      successStory: {
        select: { id: true, slug: true, title: true, publishedAt: true, featureType: true, featureImage: true, youtubeUrl: true },
      },
    },
  },
  expertTalks: {
    select: {
      expertTalk: {
        select: { id: true, slug: true, title: true, publishedAt: true, featureType: true, featureImage: true, youtubeUrl: true },
      },
    },
  },
  articles: { select: { articleSlug: true } },
}

// "Dr", "Dr.", "Dr ." etc. -> "Dr." with a single trailing space. "Prof." and
// names with no title prefix at all are left untouched.
const DR_PREFIX_REGEX = /^dr\s*\.?\s*/i

function normalizeDoctorNamePrefix(name) {
  if (!name) return name
  return name.replace(DR_PREFIX_REGEX, 'Dr. ')
}

const TITLE_PREFIX_REGEX = /^(prof|dr)\s*\.?\s*/i
const PROF_RELA_SORT_KEY = 'mohamed rela'

function doctorNameSortKey(name) {
  return (name || '').replace(TITLE_PREFIX_REGEX, '').trim().toLowerCase()
}

// Prof. Mohamed Rela first (when present in the list), then everyone else
// alphabetically A-Z, case-insensitive, ignoring the Dr./Prof. title prefix.
function sortDoctorsForDisplay(doctors) {
  return [...doctors].sort((a, b) => {
    const aKey = doctorNameSortKey(a.name)
    const bKey = doctorNameSortKey(b.name)
    const aIsRela = aKey === PROF_RELA_SORT_KEY
    const bIsRela = bKey === PROF_RELA_SORT_KEY
    if (aIsRela && !bIsRela) return -1
    if (bIsRela && !aIsRela) return 1
    return aKey.localeCompare(bKey)
  })
}

function serializeDoctor(doctor) {
  return {
    id: doctor.id,
    slug: doctor.slug,
    name: normalizeDoctorNamePrefix(doctor.name),
    image: doctor.image,
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    speciality: doctor.speciality,
    departments: doctor.departments.map((link) => link.department),
  }
}

async function listDoctorsPublicUncached(search, departmentId) {
  const trimmedSearch = search.trim()
  const deptId = Number(departmentId) || null

  const doctors = await prisma.doctor.findMany({
    where: {
      ...(trimmedSearch ? { name: { contains: trimmedSearch, mode: 'insensitive' } } : {}),
      ...(deptId
        ? { departments: { some: { department: { departmentId: deptId } } } }
        : {}),
    },
    // orderBy: { name: 'asc' },
    orderBy: { sortOrder: 'asc' },
    select: doctorCardSelect,
  })

  return sortDoctorsForDisplay(doctors.map(serializeDoctor))
}

const cachedListDoctorsPublic = unstable_cache(listDoctorsPublicUncached, ['doctors-public-list'], {
  tags: [DOCTORS_CACHE_TAG],
  revalidate: PUBLIC_DOCTORS_REVALIDATE_SECONDS,
})

export async function listDoctorsPublic({ search = '', departmentId = '' } = {}) {
  return cachedListDoctorsPublic(search, departmentId)
}

async function listDoctorsByDepartmentSlugUncached(departmentSlug) {
  const department = await prisma.department.findUnique({ where: { slug: departmentSlug }, select: { id: true } })
  if (!department) return []

  const doctors = await prisma.doctor.findMany({
    where: {
      OR: [
        { specialityId: department.id },
        { departments: { some: { departmentId: department.id } } },
      ],
    },
    orderBy: { sortOrder: 'asc' },
    select: doctorCardSelect,
  })

  return sortDoctorsForDisplay(doctors.map(serializeDoctor))
}

const cachedListDoctorsByDepartmentSlug = unstable_cache(listDoctorsByDepartmentSlugUncached, ['doctors-public-by-department-slug'], {
  tags: [DOCTORS_CACHE_TAG],
  revalidate: PUBLIC_DOCTORS_REVALIDATE_SECONDS,
})

export async function listDoctorsByDepartmentSlug(departmentSlug) {
  return cachedListDoctorsByDepartmentSlug(departmentSlug)
}

async function resolveDoctorArticleCards(doctorArticles) {
  if (!doctorArticles || doctorArticles.length === 0) return []

  const slugs = new Set(doctorArticles.map((link) => link.articleSlug))
  const allArticles = await listArticlesForDoctorLinking()
  const bySlug = new Map(allArticles.map((article) => [article.slug, article]))

  return [...slugs]
    .map((slug) => bySlug.get(slug))
    .filter(Boolean)
    .map((article) => ({
      image: article.image,
      date: article.formattedDate,
      title: article.title,
      link: article.link,
    }))
}

async function getDoctorBySlugPublicUncached(slug) {
  const doctor = await prisma.doctor.findUnique({ where: { slug }, select: doctorDetailSelect })
  if (!doctor) return null

  return {
    id: doctor.id,
    slug: doctor.slug,
    name: normalizeDoctorNamePrefix(doctor.name),
    education: doctor.education,
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    image: doctor.image,
    speciality: doctor.speciality,
    departments: doctor.departments.map((link) => link.department),
    tabs: doctor.tabs.map((tab) => ({ ...tab, content: sanitizeRichHtml(tab.content) })),
    mediaArticleCards: doctor.mediaArticles.map((link) => buildContentCard(link.mediaArticle, '/media')),
    successStoryCards: doctor.successStories.map((link) => buildContentCard(link.successStory, '/success-stories')),
    expertTalkCards: doctor.expertTalks.map((link) => buildContentCard(link.expertTalk, '/expert-talks')),
    articleCards: await resolveDoctorArticleCards(doctor.articles),
  }
}

const cachedGetDoctorBySlugPublic = unstable_cache(getDoctorBySlugPublicUncached, ['doctor-public-detail'], {
  tags: [DOCTORS_CACHE_TAG],
  revalidate: PUBLIC_DOCTORS_REVALIDATE_SECONDS,
})

export async function getDoctorBySlugPublic(slug) {
  return cachedGetDoctorBySlugPublic(slug)
}

export async function listDoctorsAdmin({ search = '', page = 1, pageSize = 20 } = {}) {
  const trimmedSearch = search.trim()
  const where = trimmedSearch ? { name: { contains: trimmedSearch, mode: 'insensitive' } } : undefined

  // Sorting (Prof. Rela first, then A-Z ignoring title prefixes) has to be
  // applied in JS, so every matching row is fetched and sorted before the
  // page is sliced out - otherwise skip/take would paginate the DB's own
  // sortOrder instead of the display order.
  const allMatching = await prisma.doctor.findMany({
    where,
    select: {
      id: true,
      slug: true,
      name: true,
      education: true,
      image: true,
      position: true,
      mainPosition: true,
      showInHomepage: true,
      quickSearch: true,
      speciality: { select: { id: true, departmentId: true, name: true } },
      departments: { select: { department: { select: { id: true, departmentId: true, name: true } } } },
    },
  })

  const sorted = sortDoctorsForDisplay(
    allMatching.map((doctor) => ({
      ...doctor,
      name: normalizeDoctorNamePrefix(doctor.name),
      departments: doctor.departments.map((link) => link.department),
    }))
  )

  const total = sorted.length
  const doctors = sorted.slice((page - 1) * pageSize, (page - 1) * pageSize + pageSize)

  return {
    doctors,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  }
}

export async function getDoctorByIdAdmin(id) {
  const doctor = await prisma.doctor.findUnique({ where: { id }, select: doctorDetailSelect })
  if (!doctor) return null

  return {
    id: doctor.id,
    slug: doctor.slug,
    name: doctor.name,
    education: doctor.education,
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    image: doctor.image,
    speciality: doctor.speciality,
    departments: doctor.departments.map((link) => link.department),
    tabs: doctor.tabs,
    mediaArticleIds: doctor.mediaArticles.map((link) => link.mediaArticle.id),
    successStoryIds: doctor.successStories.map((link) => link.successStory.id),
    expertTalkIds: doctor.expertTalks.map((link) => link.expertTalk.id),
    articleSlugs: doctor.articles.map((link) => link.articleSlug),
  }
}

async function departmentIdsToInternalIds(departmentIds) {
  const departments = await prisma.department.findMany({
    where: { departmentId: { in: departmentIds.map(Number) } },
    select: { id: true, departmentId: true },
  })

  return departments.map((d) => d.id)
}

async function mediaArticleIdsToValidIds(ids) {
  if (!Array.isArray(ids) || ids.length === 0) return []
  const rows = await prisma.mediaArticle.findMany({ where: { id: { in: ids.map(Number) } }, select: { id: true } })
  return rows.map((row) => row.id)
}

async function successStoryIdsToValidIds(ids) {
  if (!Array.isArray(ids) || ids.length === 0) return []
  const rows = await prisma.successStory.findMany({ where: { id: { in: ids.map(Number) } }, select: { id: true } })
  return rows.map((row) => row.id)
}

async function expertTalkIdsToValidIds(ids) {
  if (!Array.isArray(ids) || ids.length === 0) return []
  const rows = await prisma.expertTalk.findMany({ where: { id: { in: ids.map(Number) } }, select: { id: true } })
  return rows.map((row) => row.id)
}

function articleSlugsToValid(slugs) {
  if (!Array.isArray(slugs)) return []
  return [...new Set(slugs.map((slug) => normalizeWhitespace(slug)).filter(Boolean))]
}

function validateDoctorInput(input) {
  const errors = []

  if (!normalizeWhitespace(input.name)) errors.push('Name is required')
  if (!normalizeWhitespace(input.education)) errors.push('Education is required')
  if (!normalizeWhitespace(input.position)) errors.push('Doctor Position is required')
  if (!normalizeWhitespace(input.mainPosition)) errors.push('Main Position is required')
  if (!input.specialityDepartmentId) errors.push('Speciality is required')
  if (!Array.isArray(input.departmentIds) || input.departmentIds.length === 0) {
    errors.push('At least one department is required')
  }
  for (const tab of input.tabs ?? []) {
    if (!normalizeWhitespace(tab.heading)) errors.push('Every tab needs a heading')
    if (!normalizeWhitespace(tab.content)) errors.push('Every tab needs content')
  }

  return errors
}

export async function createDoctorAdmin(input) {
  const errors = validateDoctorInput(input)
  if (errors.length > 0) {
    const error = new Error(errors.join('; '))
    error.validation = errors
    throw error
  }

  const specialityDept = await prisma.department.findUnique({
    where: { departmentId: Number(input.specialityDepartmentId) },
  })
  if (!specialityDept) throw new Error('Selected speciality department does not exist')

  const internalDepartmentIds = await departmentIdsToInternalIds(input.departmentIds)
  if (internalDepartmentIds.length === 0) throw new Error('No valid departments selected')

  const [validMediaArticleIds, validSuccessStoryIds, validExpertTalkIds] = await Promise.all([
    mediaArticleIdsToValidIds(input.mediaArticleIds),
    successStoryIdsToValidIds(input.successStoryIds),
    expertTalkIdsToValidIds(input.expertTalkIds),
  ])
  const validArticleSlugs = articleSlugsToValid(input.articleSlugs)

  const baseSlug = slugify(input.slug || input.name)
  const slug = await ensureUniqueSlug(baseSlug)

  const doctor = await prisma.doctor.create({
    data: {
      slug,
      name: normalizeDoctorNamePrefix(normalizeWhitespace(input.name)),
      education: normalizeWhitespace(input.education),
      position: normalizeWhitespace(input.position),
      mainPosition: normalizeWhitespace(input.mainPosition),
      image: input.image || null,
      specialityId: specialityDept.id,
      departments: { create: internalDepartmentIds.map((id) => ({ departmentId: id })) },
      tabs: {
        create: (input.tabs ?? []).map((tab, index) => ({
          heading: normalizeWhitespace(tab.heading),
          content: sanitizeRichHtml(tab.content),
          sortOrder: index,
        })),
      },
      mediaArticles: { create: validMediaArticleIds.map((mediaArticleId) => ({ mediaArticleId })) },
      successStories: { create: validSuccessStoryIds.map((successStoryId) => ({ successStoryId })) },
      expertTalks: { create: validExpertTalkIds.map((expertTalkId) => ({ expertTalkId })) },
      articles: { create: validArticleSlugs.map((articleSlug) => ({ articleSlug })) },
    },
  })

  revalidateDoctorPaths([doctor.slug])

  return doctor
}

export async function updateDoctorAdmin(id, input) {
  const errors = validateDoctorInput(input)
  if (errors.length > 0) {
    const error = new Error(errors.join('; '))
    error.validation = errors
    throw error
  }

  const specialityDept = await prisma.department.findUnique({
    where: { departmentId: Number(input.specialityDepartmentId) },
  })
  if (!specialityDept) throw new Error('Selected speciality department does not exist')

  const internalDepartmentIds = await departmentIdsToInternalIds(input.departmentIds)
  if (internalDepartmentIds.length === 0) throw new Error('No valid departments selected')

  const [validMediaArticleIds, validSuccessStoryIds, validExpertTalkIds] = await Promise.all([
    mediaArticleIdsToValidIds(input.mediaArticleIds),
    successStoryIdsToValidIds(input.successStoryIds),
    expertTalkIdsToValidIds(input.expertTalkIds),
  ])
  const validArticleSlugs = articleSlugsToValid(input.articleSlugs)

  const existing = await prisma.doctor.findUnique({ where: { id }, select: { slug: true } })

  let slug
  if (input.slug) {
    slug = await ensureUniqueSlug(slugify(input.slug), id)
  }

  await prisma.$transaction([
    prisma.doctorDepartment.deleteMany({ where: { doctorId: id } }),
    prisma.doctorTab.deleteMany({ where: { doctorId: id } }),
    prisma.mediaArticleDoctor.deleteMany({ where: { doctorId: id } }),
    prisma.successStoryDoctor.deleteMany({ where: { doctorId: id } }),
    prisma.expertTalkDoctor.deleteMany({ where: { doctorId: id } }),
    prisma.doctorArticle.deleteMany({ where: { doctorId: id } }),
    prisma.doctor.update({
      where: { id },
      data: {
        ...(slug ? { slug } : {}),
        name: normalizeDoctorNamePrefix(normalizeWhitespace(input.name)),
        education: normalizeWhitespace(input.education),
        position: normalizeWhitespace(input.position),
        mainPosition: normalizeWhitespace(input.mainPosition),
        ...(input.image !== undefined ? { image: input.image || null } : {}),
        specialityId: specialityDept.id,
        departments: { create: internalDepartmentIds.map((depId) => ({ departmentId: depId })) },
        tabs: {
          create: (input.tabs ?? []).map((tab, index) => ({
            heading: normalizeWhitespace(tab.heading),
            content: sanitizeRichHtml(tab.content),
            sortOrder: index,
          })),
        },
        mediaArticles: { create: validMediaArticleIds.map((mediaArticleId) => ({ mediaArticleId })) },
        successStories: { create: validSuccessStoryIds.map((successStoryId) => ({ successStoryId })) },
        expertTalks: { create: validExpertTalkIds.map((expertTalkId) => ({ expertTalkId })) },
        articles: { create: validArticleSlugs.map((articleSlug) => ({ articleSlug })) },
      },
    }),
  ])

  const updated = await prisma.doctor.findUnique({ where: { id } })
  revalidateDoctorPaths([existing?.slug, updated.slug])

  return updated
}

export async function deleteDoctorAdmin(id) {
  const deleted = await prisma.doctor.delete({ where: { id } })
  revalidateDoctorPaths([deleted.slug])
  return deleted
}

const TOGGLEABLE_DOCTOR_FIELDS = new Set(['showInHomepage', 'quickSearch'])

export async function toggleDoctorField(id, field, value) {
  if (!TOGGLEABLE_DOCTOR_FIELDS.has(field)) {
    throw new Error(`"${field}" is not a toggleable doctor field`)
  }

  const doctor = await prisma.doctor.update({
    where: { id },
    data: { [field]: Boolean(value) },
    select: { id: true, slug: true, showInHomepage: true, quickSearch: true },
  })

  revalidateDoctorPaths([doctor.slug])

  return doctor
}

async function getQuickSearchDepartmentsUncached() {
  const links = await prisma.doctorDepartment.findMany({
    where: { doctor: { quickSearch: true } },
    select: { department: { select: { id: true, departmentId: true, name: true } } },
  })

  const byId = new Map()
  for (const link of links) {
    byId.set(link.department.id, link.department)
  }

  return [...byId.values()]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((department) => ({ id: department.departmentId, name: department.name }))
}

const cachedGetQuickSearchDepartments = unstable_cache(
  getQuickSearchDepartmentsUncached,
  ['doctors-quick-search-departments'],
  { tags: [DOCTORS_CACHE_TAG], revalidate: PUBLIC_DOCTORS_REVALIDATE_SECONDS }
)

export async function getQuickSearchDepartments() {
  return cachedGetQuickSearchDepartments()
}

async function getHomepageDoctorCardsUncached() {
  const doctors = await prisma.doctor.findMany({
    where: { showInHomepage: true },
    orderBy: { sortOrder: 'asc' },
    select: { slug: true, name: true, image: true, position: true, mainPosition: true, speciality: { select: { name: true } } },
  })

  return sortDoctorsForDisplay(
    doctors.map((doctor) => ({
      image: doctor.image,
      name: normalizeDoctorNamePrefix(doctor.name),
      speciality: doctor.speciality?.name ?? '',
      position: doctor.position,
      mainPosition: doctor.mainPosition,
      link: `/doctors/${doctor.slug}`,
    }))
  )
}

const cachedGetHomepageDoctorCards = unstable_cache(
  getHomepageDoctorCardsUncached,
  ['doctors-homepage-cards'],
  { tags: [DOCTORS_CACHE_TAG], revalidate: PUBLIC_DOCTORS_REVALIDATE_SECONDS }
)

export async function getHomepageDoctorCards() {
  return cachedGetHomepageDoctorCards()
}

export async function getDoctorContentLinkingOptions() {
  const [articles, mediaArticlesResult, successStoriesResult, expertTalksResult] = await Promise.all([
    listArticlesForDoctorLinking(),
    listMediaArticlesAdmin({ pageSize: 1000 }),
    listSuccessStoriesAdmin({ pageSize: 1000 }),
    listExpertTalksAdmin({ pageSize: 1000 }),
  ])

  return {
    articleOptions: articles.map((article) => ({ id: article.slug, name: article.title })),
    mediaArticleOptions: mediaArticlesResult.articles.map((article) => ({ id: article.id, name: article.title })),
    successStoryOptions: successStoriesResult.stories.map((story) => ({ id: story.id, name: story.title })),
    expertTalkOptions: expertTalksResult.items.map((item) => ({ id: item.id, name: item.title })),
  }
}

export async function listDoctorsForRearrangeAdmin() {
  const doctors = await prisma.doctor.findMany({
    orderBy: { sortOrder: 'asc' },
    select: {
      id: true,
      name: true,
      speciality: { select: { id: true, name: true } },
      departments: { select: { department: { select: { id: true, name: true } } } },
    },
  })

  return doctors.map((doctor) => ({
    id: doctor.id,
    name: doctor.name,
    speciality: doctor.speciality,
    departments: doctor.departments.map((link) => link.department),
  }))
}

export async function reorderDoctorsAdmin(orderedIds) {
  if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
    throw new Error('orderedIds must be a non-empty array')
  }

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.doctor.update({ where: { id: Number(id) }, data: { sortOrder: index } })
    )
  )

  revalidateDoctorPaths([])

  return listDoctorsForRearrangeAdmin()
}
