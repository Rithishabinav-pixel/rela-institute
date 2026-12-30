import { canonicalUrl } from '@/lib/seo'
import {
  listSuccessStoriesPublic,
  getSuccessStoryDepartmentsForFilter,
  getSuccessStoryDepartmentsForDropdown,
} from '@/lib/success-stories'
import SuccessStoriesListing from './SuccessStoriesListing'

export const revalidate = 3600

export const metadata = {
  title: 'Success Stories - Rela Hospital',
  description: 'Discover the inspiring success stories from Rela Hospital introduces the purpose of the page, which is to showcase success stories.',
  alternates: { canonical: canonicalUrl('/success-stories') },
}

export default async function Page() {
  const [stories, allDepartments, quickSearchDepartments] = await Promise.all([
    listSuccessStoriesPublic({}),
    getSuccessStoryDepartmentsForDropdown(),
    getSuccessStoryDepartmentsForFilter(),
  ])

  return (
    <div className="static_page">
      <SuccessStoriesListing
        stories={stories}
        allDepartments={allDepartments}
        quickSearchDepartments={quickSearchDepartments}
      />
    </div>
  )
}
