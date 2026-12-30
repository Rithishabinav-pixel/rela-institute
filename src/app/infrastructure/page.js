import InfrastructureClient from './InfrastructureClient'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Hospital Infrastructure and Technology | Rela Chennai",
  description: "See the infrastructure at Rela Hospital, Chromepet, including operation theatres, intensive care units, diagnostics and medical technology.",
  alternates: { canonical: canonicalUrl('/infrastructure') },
}

export default function Page() {
  return <InfrastructureClient />
}
