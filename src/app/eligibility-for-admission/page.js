import EligibilityClient from './EligibilityClient'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Post Doctoral Fellowship Eligibility | Rela Hospital",
  description: "Check post doctoral fellowship eligibility at Rela Hospital across liver, paediatrics, radiology, orthopaedics and other specialties.",
  alternates: { canonical: canonicalUrl('/eligibility-for-admission') },
}

export default function Page() {
  return <EligibilityClient />
}
