import { canonicalUrl } from '@/lib/seo'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';

export const metadata = {
  title: "Advanced Paediatrics - Rela Hospital",
  description: "The Institute of Advanced Paediatrics at Rela Hospital, Chennai, Consists of multiple Paediatrics of specialities that offer treatment for various children’s conditions.",
  alternates: { canonical: canonicalUrl('/department/institute-of-advanced-paediatrics') },
}

export default function Page() {
  return (
    <>
    <Client />
    <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-advanced-paediatrics" />
    </>
  );
}
