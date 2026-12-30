import { canonicalUrl } from '@/lib/seo'
import ProfMohamedRelaAppointmentBookClient from './ProfMohamedRelaAppointmentBookClient'

export const metadata = {
  title: "Book Appointment with Prof. Mohamed Rela | Rela",
  description: "Book appointment with Prof. Mohamed Rela online. Enter your details and preferred time, and the Rela Hospital team will confirm your visit.",
  alternates: { canonical: canonicalUrl('/prof-mohamed-rela-appointment-book') },
}

export default function Page() {
  return <ProfMohamedRelaAppointmentBookClient />
}
