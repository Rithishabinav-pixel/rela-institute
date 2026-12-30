import { canonicalUrl } from '@/lib/seo'
import { listExpertTalksPublic, getExpertTalkDepartmentsForFilter, getExpertTalkDepartmentsForDropdown } from '@/lib/expert-talks'
import ContentListing from '@/app/components/content/ContentListing'

export const revalidate = 3600

export const metadata = {
  title: "Health Talks by Doctors | Rela Hospital Chennai",
  description: "Watch health talks by Rela Hospital doctors on common conditions, symptoms, treatments and prevention, explained in simple terms.",
  alternates: { canonical: canonicalUrl('/expert-talk') },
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
        basePath="/expert-talk"
        heading="Expert Talk"
        emptyMessage="No expert talks found."
      />
    </div>
  )
}
