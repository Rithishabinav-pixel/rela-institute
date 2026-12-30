import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Pediatric Surgery and Urology - Rela Hospital",
  description: "The Pediatric Surgery and Urology department offers comprehensive and complete care from the smallest pre-term neonates to adolescents, with an emphasis on safe surgical practices and the best evidence-based guidelines followed worldwide.",
  alternates: { canonical: canonicalUrl('/department/institute-of-advanced-paediatrics/pediatric-surgery-and-urology') },
}

const departmentName = "institute-of-advanced-paediatrics/pediatric-surgery-and-urology"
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

  return <Client teamLink={getDepartmentTeamLink("institute-of-advanced-paediatrics/pediatric-surgery-and-urology")} doctorsData={doctorsData} />;
}
