import { unstable_cache } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { decodeEntities, getDepartmentIds, getDepartments, getDoctorIds, getWpDoctors } from '../wordpress'

const MATCHING_REVALIDATE_SECONDS = 3600

async function listInternalDoctorsForMatchingUncached() {
  return prisma.doctor.findMany({ where: { isActive: true }, select: { slug: true, name: true, image: true } })
}

const cachedListInternalDoctorsForMatching = unstable_cache(
  listInternalDoctorsForMatchingUncached,
  ['doctors-for-article-matching'],
  { tags: ['doctors'], revalidate: MATCHING_REVALIDATE_SECONDS }
)

async function listInternalDepartmentsForMatchingUncached() {
  return prisma.department.findMany({ select: { slug: true, name: true, nameNormalized: true } })
}

const cachedListInternalDepartmentsForMatching = unstable_cache(
  listInternalDepartmentsForMatchingUncached,
  ['departments-for-article-matching'],
  { tags: ['departments'], revalidate: MATCHING_REVALIDATE_SECONDS }
)

function normalizeName(value) {
  return (value ?? '').toLowerCase().trim().replace(/\s+/g, ' ')
}

// A WordPress department URL may point at a nested sub-page (a treatment or
// condition page filed under a department, e.g.
// /department/arthroscopy-sports-medicine/arthroscopy-and-sports-medicine/)
// rather than the department's own root page. When the sub-page itself has no
// matching project route, fall back to the parent segment of its URL, which
// is often an existing department.
function parentDepartmentSlugFromLink(link) {
  const match = link?.match(/\/department\/([^/]+)\//)
  return match?.[1] ?? null
}

export async function getArticleDoctors(post) {
  const ids = getDoctorIds(post)
  if (ids.length === 0) return []

  const [wpDoctors, internalDoctors] = await Promise.all([
    getWpDoctors(ids),
    cachedListInternalDoctorsForMatching(),
  ])

  const bySlug = new Map(internalDoctors.map((doctor) => [doctor.slug, doctor]))
  const byName = new Map(internalDoctors.map((doctor) => [normalizeName(doctor.name), doctor]))

  const seen = new Set()
  const resolved = []

  for (const wpDoctor of wpDoctors) {
    const name = decodeEntities(wpDoctor.title?.rendered)
    const match = bySlug.get(wpDoctor.slug) ?? byName.get(normalizeName(name))
    if (!match || seen.has(match.slug)) continue

    seen.add(match.slug)
    resolved.push({
      id: match.slug,
      name: match.name,
      image: match.image || '/assets/images/doc-sample-img.png',
      href: `/doctor/${match.slug}`,
    })
  }

  return resolved
}

export async function getArticleDepartments(post) {
  const ids = getDepartmentIds(post)
  if (ids.length === 0) return []

  const [wpDepartments, internalDepartments] = await Promise.all([
    getDepartments(ids),
    cachedListInternalDepartmentsForMatching(),
  ])

  const bySlug = new Map(internalDepartments.map((department) => [department.slug, department]))
  const byName = new Map(internalDepartments.map((department) => [department.nameNormalized, department]))

  const seen = new Set()
  const resolved = []

  for (const wpDepartment of wpDepartments) {
    const name = decodeEntities(wpDepartment.title?.rendered)
    let match = bySlug.get(wpDepartment.slug) ?? byName.get(normalizeName(name))

    if (!match) {
      const parentSlug = parentDepartmentSlugFromLink(wpDepartment.link)
      if (parentSlug && parentSlug !== wpDepartment.slug) {
        match = bySlug.get(parentSlug)
      }
    }

    if (!match || seen.has(match.slug)) continue

    seen.add(match.slug)
    resolved.push({
      id: match.slug,
      name: match.name,
      href: `/department/${match.slug}`,
    })
  }

  return resolved
}
