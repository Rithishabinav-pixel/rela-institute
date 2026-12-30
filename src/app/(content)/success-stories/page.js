import { canonicalUrl } from '@/lib/seo'
import {
  listSuccessStoriesPublic,
  getSuccessStoryDepartmentsForFilter,
  getSuccessStoryDepartmentsForDropdown,
} from '@/lib/success-stories'
import SuccessStoriesListing from './SuccessStoriesListing'

export const revalidate = 3600

export const metadata = {
  title: "Patient Success Stories | Rela Hospital Chennai",
  description: "Read patient success stories from Rela Hospital, Chennai, and learn about their conditions, treatment journeys and recovery.",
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
