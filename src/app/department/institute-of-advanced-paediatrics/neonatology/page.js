import DepartmentReleaseSections from "@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections";
import Client from "./client";
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Neonatology - Rela Hospital",
  description: "Welcome to Neonatal Intensive Care at Rela Hospital, a 15-bedded quaternary care centre providing complete care for preterm babies.",
  alternates: { canonical: canonicalUrl('/department/institute-of-advanced-paediatrics/neonatology') },
};

export default function Page() {
  return (
    <>
      <Client />
      <DepartmentReleaseSections bg="" departmentSlug="institute-of-advanced-paediatrics/neonatology" />
    </>
  );
}
