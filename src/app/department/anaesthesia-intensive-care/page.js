import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Anaesthesia and Intensive Care - Rela Hospital",
  description: "Anaesthesia is defined as the “loss of sensation.” Anaesthetics are medications that cause anaesthesia. Anesthesia refers to the use of drugs to alleviate pain caused by surgery.",
  alternates: { canonical: canonicalUrl('/department/anaesthesia-intensive-care') },
}

const departmentName = "anaesthesia-intensive-care"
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

  return <Client teamLink={getDepartmentTeamLink("anaesthesia-intensive-care")} doctorsData={doctorsData} />;
}
