import { canonicalUrl } from '@/lib/seo'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';

export const metadata = {
  title: "Department of Cardiology - Rela Hospital",
  description: "Heart, the vital muscular organ in the human body is what defines our overall wellbeing. If you are heart healthy, it means your body’s physiology is functioning at its optimal level",
  alternates: { canonical: canonicalUrl('/department/cardiology') },
}

export default function Page() {
  return (

    <>
    <Client />
    <DepartmentReleaseSections bg="" departmentSlug="cardiology" />
    </>

  );
}
