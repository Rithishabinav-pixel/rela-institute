import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Urology Hospital Near Me | Urology Hospital in Chennai",
  description: "Urology Hospital in Chennai, Rela Hospital provides advanced treatments in laparoscopic, cystoscopy, TRUS biopsy services at affordable prices | Urology Hospital Near Me",
  alternates: { canonical: canonicalUrl('/department/urology') },
}

export default function Page() {
  return <Client />;
}
