import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Internal Medicine - Rela Hospital",
  description: "Internists at Rela Hospital Department of Internal Medicine in Chennai are primary care doctors who are experts in treating patients with common as well as rare diseases.",
  alternates: { canonical: canonicalUrl('/department/internal-medicine') },
}

const departmentName = "internal-medicine"
const MAX_SLIDER_DOCTORS = 7

export default async function Page() {
  const departmentDoctors = await listDoctorsByDepartmentSlug(departmentName)

  const doctorsData = departmentDoctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
    image: doctor.image || '/assets/images/doc-sample-img.png',
    name: doctor.name,
    speciality: doctor.speciality?.name || '',
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    link: `/doctor/${doctor.slug}`,
  }))

  return (
    <>
      <Client teamLink={getDepartmentTeamLink("internal-medicine")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="" departmentSlug={departmentName} />
    </>
  );
}
