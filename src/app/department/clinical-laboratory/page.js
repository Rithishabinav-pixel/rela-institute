import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Clinical Laboratory - Rela Hospital",
  description: "Our specialized doctors work with different specialties like Liver Transplant, BMT, Gastroenterology, Paediatrics, Oncology, Neurosurgery, Urology and Nephrology. We are also involved in research and publish in peer-reviewed journals.",
  alternates: { canonical: canonicalUrl('/department/clinical-laboratory') },
}

const departmentName = "clinical-laboratory"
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

  return <Client teamLink={getDepartmentTeamLink("clinical-laboratory")} doctorsData={doctorsData} />;
}
