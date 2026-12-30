import { canonicalUrl } from '@/lib/seo'
import {
  listMediaArticlesPublic,
  getMediaArticleDepartmentsForFilter,
  getMediaArticleDepartmentsForDropdown,
} from '@/lib/media-articles'
import MediaListing from './MediaListing'

export const revalidate = 3600

export const metadata = {
  title: 'Media - Rela Hospital',
  description: 'Stay updated with Rela Institute\'s media section for the latest news, events, and healthcare breakthroughs. Join us in shaping a healthier future.',
  alternates: { canonical: canonicalUrl('/media') },
}

export default async function Page() {
  const [articles, allDepartments, quickSearchDepartments] = await Promise.all([
    listMediaArticlesPublic({}),
    getMediaArticleDepartmentsForDropdown(),
    getMediaArticleDepartmentsForFilter(),
  ])

  return (
    <div className="static_page">
      <MediaListing
        articles={articles}
        allDepartments={allDepartments}
        quickSearchDepartments={quickSearchDepartments}
      />
    </div>
  )
}
