import { canonicalUrl } from '@/lib/seo'
import AwardsHonorsClient from './AwardsHonorsClient'

export const metadata = {
  title: "Awards and Accreditations | Rela Hospital Chennai",
  description: "View the awards, accreditations and recognitions received by Rela Hospital, Chennai, for patient care, clinical work and medical programmes.",
  alternates: { canonical: canonicalUrl('/about-us/awards-honors') },
}

export default function Page() {
  return <AwardsHonorsClient />
}
