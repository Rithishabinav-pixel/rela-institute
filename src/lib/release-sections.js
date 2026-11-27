import { getDepartmentBySlugPublic } from './departments.js'
import { listSuccessStoriesPublic } from './success-stories.js'
import { listMediaArticlesPublic } from './media-articles.js'
import { listEventsPublic } from './events.js'
import { listExpertTalksPublic } from './expert-talks.js'

const CARD_FALLBACK_IMAGE = '/assets/images/sample-article-img.png'
const MAX_CARDS_PER_SECTION = 4

const CATEGORIES = [
  { key: 'successStories', title: 'Success Stories', basePath: '/success-stories', listPublic: listSuccessStoriesPublic },
  { key: 'media', title: 'Media', basePath: '/media', listPublic: listMediaArticlesPublic },
  { key: 'events', title: 'Events', basePath: '/events', listPublic: listEventsPublic },
  { key: 'expertTalks', title: 'Expert Talks', basePath: '/expert-talks', listPublic: listExpertTalksPublic },
]

function buildReleaseCard(item, basePath) {
  return {
    id: item.id,
    image: item.thumbnailUrl || CARD_FALLBACK_IMAGE,
    title: item.title,
    link: `${basePath}/${item.slug}`,
  }
}

// Fetches Success Stories / Media / Events / Expert Talks for the given department
// (by its public slug), using the same cached listPublic() functions and departmentId
// filter already used by the public /doctors-style listing pages. Returns only the
// categories that actually have records for this department, in the fixed category
// order above, each capped to MAX_CARDS_PER_SECTION cards (most recent first, since
// listPublic already orders by publishedAt desc) — ready for alternating-background
// rendering by the caller.
export async function getDepartmentReleaseSections(departmentSlug) {
  const department = await getDepartmentBySlugPublic(departmentSlug)
  if (!department) return []

  const sections = await Promise.all(
    CATEGORIES.map(async (category) => {
      const items = await category.listPublic({ departmentId: department.departmentId })
      return {
        key: category.key,
        title: category.title,
        basePath: category.basePath,
        items: items.slice(0, MAX_CARDS_PER_SECTION).map((item) => buildReleaseCard(item, category.basePath)),
      }
    })
  )

  return sections.filter((section) => section.items.length > 0)
}
