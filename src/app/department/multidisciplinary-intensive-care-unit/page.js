import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Multidisciplinary Intensive Care Unit - Rela Hospital",
  description: "The Multidisciplinary Intensive Care Unit (MDICU) at RIMC is a highly specialised critical care facility managing patients with life-threatening and multi-organ conditions.",
  alternates: { canonical: canonicalUrl('/department/multidisciplinary-intensive-care-unit') },
}

const departmentName = "multidisciplinary-intensive-care-unit"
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

  return <Client teamLink={getDepartmentTeamLink("multidisciplinary-intensive-care-unit")} doctorsData={doctorsData} />;
}
