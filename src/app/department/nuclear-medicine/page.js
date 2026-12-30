import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Nuclear Medicine & Theranostics Centre in Chennai | Rela Hospital",
  description: "Advanced molecular imaging and theranostics at Rela Hospital, Chennai — PET/CT, PSMA and DOTATATE PET, PRRT, PSMA and radioiodine therapy, delivered through multidisciplinary care.",
  alternates: { canonical: canonicalUrl('/department/nuclear-medicine') },
}

export default function Page() {
  return <Client />;
}
