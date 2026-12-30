import { canonicalUrl } from '@/lib/seo'
import ProfMohamedRelaAppointmentClient from './ProfMohamedRelaAppointmentClient'

export const metadata = {
  title: "Prof. Mohamed Rela Appointment - Rela Hospital",
  description: "Take charge of your health. Book an appointment with Prof. Mohamed Rela at Rela Hospital and get expert care from a world-renowned liver transplant surgeon.",
  alternates: { canonical: canonicalUrl('/prof-mohamed-rela-appointment') },
}

export default function Page() {
  return <ProfMohamedRelaAppointmentClient />
}
