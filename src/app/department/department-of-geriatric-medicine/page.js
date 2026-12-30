import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Department of Geriatric Medicine - Rela Hospital",
  description: "Our Geriatric Medicine team provides specialised care for older adults, managing age-related health concerns and chronic conditions to support healthy ageing.",
  alternates: { canonical: canonicalUrl('/department/department-of-geriatric-medicine') },
}

export default function Page() {
  return <Client />;
}
