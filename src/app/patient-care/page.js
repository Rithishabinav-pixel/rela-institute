import { canonicalUrl } from '@/lib/seo'
import PatientCareClient from './PatientCareClient'

export const metadata = {
  title: "Inpatient and Outpatient Care | Rela Hospital Chennai",
  description: "Know what to expect at Rela Hospital, from outpatient consultation to admission, inpatient care, discharge and follow-up.",
  alternates: { canonical: canonicalUrl('/patient-care') },
}

export default function Page() {
  return <PatientCareClient />
}
