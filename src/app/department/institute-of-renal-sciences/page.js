import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Renal Sciences - Rela Hospital",
  description: "Renal medicine is an intriguing and necessary discipline in the present day, given the rising frequency of metabolic syndrome and diabetes. It is critical to recognise renal illness early to treat or postpone the course of the disease.",
  alternates: { canonical: canonicalUrl('/department/institute-of-renal-sciences') },
}

const departmentName = "institute-of-renal-sciences"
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

  return <Client teamLink={getDepartmentTeamLink("institute-of-renal-sciences")} doctorsData={doctorsData} />;
}
