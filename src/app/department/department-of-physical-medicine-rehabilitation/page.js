import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Department of Physical Medicine & Rehabilitation - Rela Hospital",
  description: "Our Physical Medicine and Rehabilitation team improves mobility and restores physical function through personalised rehabilitation programmes and specialised care.",
  alternates: { canonical: canonicalUrl('/department/department-of-physical-medicine-rehabilitation') },
}

export default function Page() {
  return <Client />;
}
