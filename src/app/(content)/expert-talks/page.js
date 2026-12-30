import { canonicalUrl } from '@/lib/seo'
import { listExpertTalksPublic, getExpertTalkDepartmentsForFilter, getExpertTalkDepartmentsForDropdown } from '@/lib/expert-talks'
import ContentListing from '@/app/components/content/ContentListing'

export const revalidate = 3600

export const metadata = {
  title: 'Expert Talks',
  description: 'Explore expert talks from the specialists at Rela Hospital, featuring insights, advice and the latest updates on a wide range of health topics.',
  alternates: { canonical: canonicalUrl('/expert-talks') },
}

export default async function Page() {
  const [items, allDepartments, quickSearchDepartments] = await Promise.all([
    listExpertTalksPublic({}),
    getExpertTalkDepartmentsForDropdown(),
    getExpertTalkDepartmentsForFilter(),
  ])

  return (
    <div className="static_page">
      <ContentListing
        items={items}
        allDepartments={allDepartments}
        quickSearchDepartments={quickSearchDepartments}
        basePath="/expert-talks"
        heading="Expert Talks"
        emptyMessage="No expert talks found."
      />
    </div>
  )
}
