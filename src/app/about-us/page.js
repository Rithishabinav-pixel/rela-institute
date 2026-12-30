import { canonicalUrl } from '@/lib/seo'
import AboutUsClient from './AboutUsClient'

export const metadata = {
  title: "About Us - Rela Hospital",
  description: "Rela Hospital, an International Medical facility, is a quaternary care hospital dedicated to fostering and responding to the needs of a diverse patient population.",
  alternates: { canonical: canonicalUrl('/about-us') },
}

export default function Page() {
  return <AboutUsClient />
}
