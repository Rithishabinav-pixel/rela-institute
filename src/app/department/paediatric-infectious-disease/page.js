import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Paediatric Infectious Disease - Rela Hospital",
  description: "In India, childhood infections are one of the most common reasons children fall sick. Rela Hospital has excellent paediatric specialists in our Department of Paediatric Infectious Disease",
  alternates: { canonical: canonicalUrl('/department/paediatric-infectious-disease') },
}

export default function Page() {
  return <Client />;
}
