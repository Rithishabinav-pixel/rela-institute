import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Ear, Nose & Throat - Rela Hospital",
  description: "The ENT or the ear nose and throat department in Rela Hospital caters to the diagnosis and treatment of people who are suffering from illnesses and disorders pertaining to the Ear, Nose and Throat.",
  alternates: { canonical: canonicalUrl('/department/ear-nose-throat') },
}

const departmentName = "ear-nose-throat"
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

  return <Client teamLink={getDepartmentTeamLink("ear-nose-throat")} doctorsData={doctorsData} />;
}
