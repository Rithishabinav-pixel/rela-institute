import { canonicalUrl } from '@/lib/seo'
import SecondOpinionClient from './SecondOpinionClient'

export const metadata = {
  title: "Second Opinion - Rela Hospital",
  description: "Request a second opinion from Rela Hospital's specialists if you have questions about your diagnosis, a complex condition, or before major treatment.",
  alternates: { canonical: canonicalUrl('/second-opinion') },
}

export default function Page() {
  return <SecondOpinionClient />
}
