import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Intensive Care Unit - Rela Hospital",
  description: "At Rela Hospital, the Intensive Care Unit isn't just a place, it's a lifeline, providing critical care with advanced monitoring and expert medical teams.",
  alternates: { canonical: canonicalUrl('/department/intensive-care-unit') },
}

const departmentName = "intensive-care-unit"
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

  return <Client teamLink={getDepartmentTeamLink("intensive-care-unit")} doctorsData={doctorsData} />;
}
