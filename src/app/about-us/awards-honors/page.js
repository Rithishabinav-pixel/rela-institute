import { canonicalUrl } from '@/lib/seo'
import AwardsHonorsClient from './AwardsHonorsClient'

export const metadata = {
  title: "Awards & Honors - Rela Hospital",
  description: "At Rela Hospital, we’re proud of the awards that recognize the quality of care we give our patients and families, and the supportive work environment we",
  alternates: { canonical: canonicalUrl('/about-us/awards-honors') },
}

export default function Page() {
  return <AwardsHonorsClient />
}
