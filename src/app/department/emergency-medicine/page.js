import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

export const metadata = {
  title: "Emergency Medicine - Rela Hospital",
  description: "In an emergency, every decision matters but the first step stands most crucial. We ensure that our first step covers it all!",
  alternates: { canonical: canonicalUrl('/department/emergency-medicine') },
}

const departmentName = "emergency-medicine"

export default function Page() {
  return (
    <>
      <Client />
      <DepartmentReleaseSections bg="reverse" departmentSlug={departmentName} />
    </>
  );
}
