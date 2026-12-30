import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Expert Specialists in Anesthesia and Critical Care, Dr. Rela Institute Chennai",
  description: "Our Anesthesiology & Critical Care department maintains the best high standard quality in providing anaesthesia care medicine.",
  alternates: { canonical: canonicalUrl('/department/institute-of-anesthesia-and-critical-care') },
}

const departmentName = "institute-of-anesthesia-and-critical-care"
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

  return <Client teamLink={getDepartmentTeamLink("institute-of-anesthesia-and-critical-care")} doctorsData={doctorsData} />;
}
