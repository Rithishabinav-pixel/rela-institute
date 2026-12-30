import { canonicalUrl } from '@/lib/seo'
import ProfMohamedRelaAppointmentClient from './ProfMohamedRelaAppointmentClient'

export const metadata = {
  title: "Prof. Mohamed Rela Appointment | Liver Consultation",
  description: "Request a Prof. Mohamed Rela appointment for liver disease and liver transplant consultation at Rela Hospital, Chennai.",
  alternates: { canonical: canonicalUrl('/prof-mohamed-rela-appointment') },
}

export default function Page() {
  return <ProfMohamedRelaAppointmentClient />
}
