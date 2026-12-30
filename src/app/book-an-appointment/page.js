import { canonicalUrl } from '@/lib/seo'
import BookAppointmentClient from './BookAppointmentClient'

export const metadata = {
  title: "Book an Appointment - Rela Hospital",
  description: "Book an appointment at Rela Hospital. Share your name, contact details, preferred location and message, and our team will get in touch to schedule your visit.",
  alternates: { canonical: canonicalUrl('/book-an-appointment') },
}

export default function Page() {
  return <BookAppointmentClient />
}
