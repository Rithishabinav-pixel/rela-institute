import { canonicalUrl } from '@/lib/seo'
import SecondOpinionClient from './SecondOpinionClient'

export const metadata = {
  title: "Medical Second Opinion in Chennai | Rela Hospital",
  description: "Get a medical second opinion in Chennai from Rela Hospital specialists on your diagnosis, surgery or treatment plan. Send your details online.",
  alternates: { canonical: canonicalUrl('/second-opinion') },
}

export default function Page() {
  return <SecondOpinionClient />
}
