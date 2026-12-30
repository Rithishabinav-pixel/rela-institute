import { canonicalUrl } from '@/lib/seo'
import AboutUsClient from './AboutUsClient'

export const metadata = {
  title: "About Rela Hospital Chennai | Quaternary Care Hospital",
  description: "Learn about Dr. Rela Institute and Medical Centre, a quaternary care hospital in Chromepet, Chennai, its vision, its team and the care it provides.",
  alternates: { canonical: canonicalUrl('/about-us') },
}

export default function Page() {
  return <AboutUsClient />
}
