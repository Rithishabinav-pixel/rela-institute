import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Medical Oncology - Rela Hospital",
  description: "Rela Hospital has an established Division of Medical Oncology, which singularly caters to comprehensive treatment and care for its cancer patients.",
  alternates: { canonical: canonicalUrl('/department/medical-oncology') },
}

const departmentName = "medical-oncology"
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
      <Client teamLink={getDepartmentTeamLink("medical-oncology")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="" departmentSlug={departmentName} />
    </>
  );
}
