import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Best Neurology and Neurosurgery Hospital",
  description: "Our neurosurgeons Dr. M. Anbuselvam, Dr. Natesan Damodaran and Dr. Muralidharan Vetrivel provide treatment for a wide range of neurological conditions involving the brain and spine.",
  alternates: { canonical: canonicalUrl('/department/neurosurgery') },
}

export default function Page() {
  return <Client />;
}
