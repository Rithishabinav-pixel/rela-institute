import { canonicalUrl } from '@/lib/seo'
import {
  listMediaArticlesPublic,
  getMediaArticleDepartmentsForFilter,
  getMediaArticleDepartmentsForDropdown,
} from '@/lib/media-articles'
import MediaListing from './MediaListing'

export const revalidate = 3600

export const metadata = {
  title: "Rela Hospital News and Media Coverage",
  description: "Read news, press releases and media coverage about Rela Hospital, Chennai, including medical milestones, announcements and public initiatives.",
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
