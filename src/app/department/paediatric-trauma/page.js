import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Paediatric Trauma - Rela Hospital",
  description: "According to statistics, the leading cause for death in children between the ages of 1 and 14 years is trauma, which also is one of the reasons for temporary or permanent disability in kids.",
  alternates: { canonical: canonicalUrl('/department/paediatric-trauma') },
}

const departmentName = "paediatric-trauma"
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

  return <Client teamLink={getDepartmentTeamLink("paediatric-trauma")} doctorsData={doctorsData} />;
}
