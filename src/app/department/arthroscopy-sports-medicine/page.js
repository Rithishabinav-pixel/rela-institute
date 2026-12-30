import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Arthroscopy: Purpose, Procedure, Recovery",
  description: "Arthroscopy is a surgical procedure that is performed on joints. It is done to diagnose and treat joint problems. It is a minimally invasive procedure.",
  alternates: { canonical: canonicalUrl('/department/arthroscopy-sports-medicine') },
}

const departmentName = "arthroscopy-sports-medicine"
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

  return <Client teamLink={getDepartmentTeamLink("arthroscopy-sports-medicine")} doctorsData={doctorsData} />;
}
