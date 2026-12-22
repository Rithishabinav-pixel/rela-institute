import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';

export const metadata = {
  title: "Department of Neurology - Rela Hospital",
  description: "Rela Hospital’s Department of Neurology provides comprehensive evaluation and management of a wide range of neurological conditions.",
}

export default function Page() {
  return (
    <>
    <Client />
      <DepartmentReleaseSections bg="reverse" departmentSlug="neurology" />
    </>
  )
}
