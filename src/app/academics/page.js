import { canonicalUrl } from '@/lib/seo'
import AcademicsClient from './AcademicsClient'

export const metadata = {
  title: "Academics | Fellowships At Rela hospital - Rela Hospital",
  description: "Keeping in view the explosion of knowledge in modern medicine, Rela hospital (accredited Bharat Institute of Higher Education & Research) has introduced a series of Post-Doctoral Fellowship Programmes",
  alternates: { canonical: canonicalUrl('/academics') },
}

export default function Page() {
  return <AcademicsClient />
}
