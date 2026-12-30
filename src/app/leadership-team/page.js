import LeadershipTeamClient from './LeadershipTeamClient'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Leadership Team - Rela Hospital",
  description: "Meet the leaders guiding Rela Hospital's journey towards better healthcare, bringing together multidisciplinary expertise in clinical practice and hospital administration.",
  alternates: { canonical: canonicalUrl('/leadership-team') },
}

export default function Page() {
  return <LeadershipTeamClient />
}
