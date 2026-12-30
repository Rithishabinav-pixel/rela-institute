import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Paediatric Orthopaedics - Rela Hospital",
  description: "Kids are not small adults. Their orthopaedic problems and its solutions require special and unique expertise. Institute of Orthopaedics has a qualified full time paediatric orthopedic specialist to deliver high quality paediatric orthopedic care.",
  alternates: { canonical: canonicalUrl('/department/paediatric-orthopaedics-2') },
}

const departmentName = "paediatric-orthopaedics-2"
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

  return <Client teamLink={getDepartmentTeamLink("paediatric-orthopaedics-2")} doctorsData={doctorsData} />;
}
