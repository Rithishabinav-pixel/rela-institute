import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Bariatric & Metabolic Surgery - Rela Hospital",
  description: "Bariatric surgery works in various methods, including limiting the quantity of food a stomach can contain and decreasing the body's capability to absorb nutrients or a mixture of both.",
}

const departmentName = "bariatric-metabolic-surgery"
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
      <Client teamLink={getDepartmentTeamLink("bariatric-metabolic-surgery")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="" departmentSlug="bariatric-metabolic-surgery" />
    </>
  );
}
