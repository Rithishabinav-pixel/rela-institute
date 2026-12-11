import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';

export default function Page() {
  return (
    <>
    <Client />
    <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-advanced-paediatrics" />
    </>
  );
}
