import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Plastic and Reconstructive Surgery in Chennai | Rela Hospital",
  description: "Plastic & Reconstructive Surgery at Dr. Rela Hospital, Chennai is performed by an expert team of surgeons.",
  alternates: { canonical: canonicalUrl('/department/plastic-and-reconstructive-surgery') },
}

export default function Page() {
  return <Client />;
}
