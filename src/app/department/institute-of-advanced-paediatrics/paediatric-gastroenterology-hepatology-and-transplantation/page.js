import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Paediatric Gastroenterology, Hepatology and Transplantation - Rela Hospital",
  description: "The Paediatric Gastroenterology Hepatology & Transplantation department sees paediatric patients from birth through 18 years of age. It provides a comprehensive, multidisciplinary approach to diagnosing and treating gastrointestinal, liver, pancreatic and nutritional disorders.",
  alternates: { canonical: canonicalUrl('/department/institute-of-advanced-paediatrics/paediatric-gastroenterology-hepatology-and-transplantation') },
}

const departmentName = "institute-of-advanced-paediatrics/paediatric-gastroenterology-hepatology-and-transplantation"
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


  return (
  <>
  <Client teamLink={getDepartmentTeamLink("institute-of-advanced-paediatrics/paediatric-gastroenterology-hepatology-and-transplantation")} doctorsData={doctorsData} />
  {/* <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-liver-disease-transplantation" /> */}
  </>
  
  )
}
