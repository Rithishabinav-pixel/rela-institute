import { canonicalUrl } from '@/lib/seo'
import AcademicsClient from './AcademicsClient'

export const metadata = {
  title: "Medical Academic Programmes in Chennai | Rela Hospital",
  description: "Explore academic programmes and medical training at Rela Hospital, Chennai. Find details on courses, eligibility and how to apply.",
  alternates: { canonical: canonicalUrl('/academics') },
}

export default function Page() {
  return <AcademicsClient />
}
