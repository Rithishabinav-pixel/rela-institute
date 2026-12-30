import LeadershipTeamClient from './LeadershipTeamClient'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Leadership Team | Rela Hospital Chennai",
  description: "Meet the leadership team of Rela Hospital, Chennai, and learn about the people who guide its clinical services, operations and growth.",
  alternates: { canonical: canonicalUrl('/leadership-team') },
}

export default function Page() {
  return <LeadershipTeamClient />
}
