import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

export const metadata = {
  title: "Department of Paediatric Liver Transplantation - Rela Hospital",
  description: "Paediatric liver transplant programme at Rela Hospital, is one of the world’s largest children liver transplant programs. With more than 100 Paediatric liver transplants per year in 2022, it has evolved as the largest Paediatric liver transplant programme.",
  alternates: { canonical: canonicalUrl('/department/paediatric-liver-transplantation') },
}

// This department is stored under the Institute of Liver Disease & Transplantation slug.
const releaseDepartmentSlug = "institute-of-liver-disease-transplantation/paediatric-liver-transplantation"

export default function Page() {
  return (
    <>
      <Client />
      <DepartmentReleaseSections bg="reverse" departmentSlug={releaseDepartmentSlug} />
    </>
  );
}
