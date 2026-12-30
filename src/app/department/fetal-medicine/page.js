import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Fetal Medicine - Rela Hospital",
  description: "Mediscans is known worldwide for their advanced Perinatal ultrasound scans and fetal therapeutics",
  alternates: { canonical: canonicalUrl('/department/fetal-medicine') },
}

export default function Page() {
  return <Client />;
}
