import { canonicalUrl } from '@/lib/seo'
import RoboticSurgeryClient from './RoboticSurgeryClient'

export const metadata = {
  title: "Rela Hospital | Best Robotic Surgery Hospital in Chennai",
  description: "Discover Rela Hospital, one of the best robotic surgery hospitals in Chennai, offering Da Vinci-assisted procedures for precise, minimally invasive liver surgery.",
  alternates: { canonical: canonicalUrl('/department/robotic-surgery') },
}

export default function Page() {
  return <RoboticSurgeryClient />
}
