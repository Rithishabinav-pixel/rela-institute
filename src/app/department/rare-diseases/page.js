import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Rare Diseases - Rela Hospital",
  description: "At Rela Hospital's Centre of Excellence for Rare Diseases, rare conditions receive extraordinary care delivered with empathy, precision and multidisciplinary expertise.",
  alternates: { canonical: canonicalUrl('/department/rare-diseases') },
}

export default function Page() {
  return <Client />;
}
