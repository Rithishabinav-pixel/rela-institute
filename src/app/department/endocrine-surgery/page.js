import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Endocrine Surgery - Rela Hospital",
  description: "Endocrine Surgery is a relatively modern and quite an advanced medical speciality that has garnered pace in the last two decades for treating various anomalies and health conditions related to endocrine glands.",
  alternates: { canonical: canonicalUrl('/department/endocrine-surgery') },
}

const departmentName = "endocrine-surgery"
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

  return <Client teamLink={getDepartmentTeamLink("endocrine-surgery")} doctorsData={doctorsData} />;
}
