import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Spine Surgery | Rela Institute",
  description: "Spine surgery is a medical procedure that involves surgical interventions performed on the spine to address various conditions affecting the vertebral column.",
  alternates: { canonical: canonicalUrl('/department/spine-surgery') },
}

export default function Page() {
  return <Client />;
}
