import { canonicalUrl } from '@/lib/seo'
import ContactUsClient from './ContactUsClient'

export const metadata = {
  title: "Contact Us - Rela Hospital",
  description: "Contact Rela Hospital for inquiries, feedback, or to learn more about our services. Our dedicated team is here to assist you. Get in touch today!",
  alternates: { canonical: canonicalUrl('/contact-us') },
}

export default function Page() {
  return <ContactUsClient />
}
