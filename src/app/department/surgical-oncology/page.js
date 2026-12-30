import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Surgical Oncology - Rela Hospital",
  description: "Rela Institute of Medical Sciences created the Department of Surgical Oncology to provide advanced surgical treatment for cancer patients and to foster cancer research and education.",
  alternates: { canonical: canonicalUrl('/department/surgical-oncology') },
}

const departmentName = "surgical-oncology"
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
      <Client teamLink={getDepartmentTeamLink("surgical-oncology")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="" departmentSlug={departmentName} />
    </>
  );
}
