import { canonicalUrl } from '@/lib/seo'
import PatientCareClient from './PatientCareClient'

export const metadata = {
  title: "Patient Care - Rela Hospital",
  description: "Experience compassionate and personalized patient care at Rela Institute. Our dedicated team is committed to your well-being. Discover top-notch healthcare today!",
  alternates: { canonical: canonicalUrl('/patient-care') },
}

export default function Page() {
  return <PatientCareClient />
}
