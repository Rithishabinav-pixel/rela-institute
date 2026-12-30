import { canonicalUrl } from '@/lib/seo'
import ProfMohamedRelaAppointmentBookClient from './ProfMohamedRelaAppointmentBookClient'

export const metadata = {
  title: "Prof. Mohamed Rela Appointment Book - Rela Hospital",
  description: "Book your appointment with Prof. Mohamed Rela at Rela Hospital in a few simple steps: patient details, medical details, preferred week and confirmation.",
  alternates: { canonical: canonicalUrl('/prof-mohamed-rela-appointment-book') },
}

export default function Page() {
  return <ProfMohamedRelaAppointmentBookClient />
}
