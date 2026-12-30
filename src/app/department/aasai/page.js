import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "AASAI - Rela’s Fertility Unit - Rela Hospital",
  description: "AASAI, Rela's Fertility Unit in Chennai, combines compassionate care with advanced reproductive science to support your journey to parenthood.",
  alternates: { canonical: canonicalUrl('/department/aasai') },
}

export default function Page() {
  return <Client />;
}
