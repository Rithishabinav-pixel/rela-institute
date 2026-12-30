import InfrastructureClient from './InfrastructureClient'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Infrastructure - Rela Hospital",
  description: "Rela Hospital combines advanced medical technology, specialised equipment and experienced critical care teams to support timely diagnosis and treatment.",
  alternates: { canonical: canonicalUrl('/infrastructure') },
}

export default function Page() {
  return <InfrastructureClient />
}
