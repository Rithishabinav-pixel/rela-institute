import EligibilityClient from './EligibilityClient'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Eligibility for Admission - Rela Hospital",
  description: "Discover fellowship opportunities across various specialities at Rela Hospital, with structured training to develop your clinical knowledge and skills.",
  alternates: { canonical: canonicalUrl('/eligibility-for-admission') },
}

export default function Page() {
  return <EligibilityClient />
}
