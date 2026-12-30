import { canonicalUrl } from '@/lib/seo'
import FromTheDeskOfProfMohamedRelaClient from './FromTheDeskOfProfMohamedRelaClient'

export const metadata = {
  title: "From the Desk of Prof. Mohamed Rela | Rela Hospital",
  description: "Read a message from Prof. Mohamed Rela, liver transplant surgeon, on his journey, his approach to patient care and the vision behind Rela Hospital.",
  alternates: { canonical: canonicalUrl('/about-us/from-the-desk-of-prof-mohamed-rela') },
}

export default function Page() {
  return <FromTheDeskOfProfMohamedRelaClient />
}
