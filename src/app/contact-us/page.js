import { canonicalUrl } from '@/lib/seo'
import ContactUsClient from './ContactUsClient'

export const metadata = {
  title: "Contact Us | Best Private Hospital in Chennai",
  description: "Contact Rela Hospital, CLC Works Road, Chromepet, Chennai 600044. Call +91 44 6666 7777 for appointments, enquiries and directions.",
  alternates: { canonical: canonicalUrl('/contact-us') },
}

export default function Page() {
  return <ContactUsClient />
}
