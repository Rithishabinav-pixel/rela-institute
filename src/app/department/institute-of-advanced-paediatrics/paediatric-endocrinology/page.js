import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Paediatric Endocrinology - Rela Hospital",
  description: "Paediatric endocrinologists treat patients from infancy to late adolescence and young adulthood.",
  alternates: { canonical: canonicalUrl('/department/institute-of-advanced-paediatrics/paediatric-endocrinology') },
}

const departmentName = "institute-of-advanced-paediatrics/paediatric-endocrinology"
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
   <Client teamLink={getDepartmentTeamLink("institute-of-advanced-paediatrics/paediatric-endocrinology")} doctorsData={doctorsData} />
   {/* <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-liver-disease-transplantation" /> */}
   </>
   
   )
}
