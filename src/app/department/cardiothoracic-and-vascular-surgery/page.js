import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Cardiothoracic and Vascular Surgery - Rela Hospital",
  description: "The heart is an incredible muscular organ and the lifeline of human body. Our mere existence depends on its functioning and how it aids other vital organs in the absorption of nutrients, flushing out wastes, even as it pumps us with oxygen.",
  alternates: { canonical: canonicalUrl('/department/cardiothoracic-and-vascular-surgery') },
}

const departmentName = "cardiothoracic-and-vascular-surgery"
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
      <Client teamLink={getDepartmentTeamLink("cardiothoracic-and-vascular-surgery")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="reverse" departmentSlug={departmentName} />
    </>
  );
}
