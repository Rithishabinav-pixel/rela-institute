import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

const departmentName = "emergency-medicine"

export default function Page() {
  return (
    <>
      <Client />
      <DepartmentReleaseSections bg="reverse" departmentSlug={departmentName} />
    </>
  );
}
