import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Intestine Rehabilitation Unit - Rela Hospital",
  description: "The Centre of Excellence for Intestinal Rehabilitation and Nutrition Support (IRNS) at Rela Hospital offers comprehensive care for intestinal failure and related conditions.",
  alternates: { canonical: canonicalUrl('/department/intestine-rehabilitation-unit') },
}

const departmentName = "intestine-rehabilitation-unit"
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

  return <Client teamLink={getDepartmentTeamLink("intestine-rehabilitation-unit")} doctorsData={doctorsData} />;
}
