import { canonicalUrl } from '@/lib/seo'
import FromTheDeskOfProfMohamedRelaClient from './FromTheDeskOfProfMohamedRelaClient'

export const metadata = {
  title: "From the Desk of Prof. Mohamed Rela - Rela Hospital",
  description: "The sum and substance of a man is essentially routed in his origins but the raw material is moulded by the wealth of experience that life deals out. Prof.",
  alternates: { canonical: canonicalUrl('/about-us/from-the-desk-of-prof-mohamed-rela') },
}

export default function Page() {
  return <FromTheDeskOfProfMohamedRelaClient />
}
