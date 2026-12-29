import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Breast Care - Rela Hospital",
  description: "Rela Hospital's Breast Care' team is comprised of some of the area's most dedicated and respected doctors and clinical staff, who specialize in Breast Care.",
}

export default async function Page() {


  return (
    <>
      <Client />
   
    </>
  );
}
