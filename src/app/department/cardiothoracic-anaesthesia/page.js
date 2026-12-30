import { canonicalUrl } from '@/lib/seo'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Best Cardiac anesthesia Doctors in Chennai Dr. Rela Hospital",
  description: "Dr Rela Hospital have a renowned team of Cardiothoracic Anaesthesia doctors in Chennai who are experts in treating Cardiothoracic patients.",
  alternates: { canonical: canonicalUrl('/department/cardiothoracic-anaesthesia') },
}

const departmentName = "cardiothoracic-anaesthesia"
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

  return(
    <>
<Client teamLink={getDepartmentTeamLink("cardiothoracic-anaesthesia")} doctorsData={doctorsData} />
<DepartmentReleaseSections bg="" departmentSlug="cardiothoracic-anaesthesia" />
</>
  ) 
}
