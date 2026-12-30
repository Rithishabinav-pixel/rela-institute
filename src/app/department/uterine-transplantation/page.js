import Client from "./client";
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Uterine Transplantation - Rela Hospital",
  description: "Uterine Transplantation is a very recent breakthrough in the world of reproductive medicine and organ transplant",
  alternates: { canonical: canonicalUrl('/department/uterine-transplantation') },
};

export default function Page() {
  return (
    <Client />
  );
}
