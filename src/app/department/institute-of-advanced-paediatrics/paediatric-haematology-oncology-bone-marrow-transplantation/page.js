import React from 'react'
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections'
import Client from './client'

export const metadata = {
  title: "Paediatric Haematology, Oncology & Bone Marrow Transplantation - Rela Hospital",
  description: "We, the team of Paediatric Haematology and Oncology specialists, at Rela Hospital, offer holistic care for children, adolescents, and young adults with all types of cancers, blood disorders, and congenital immune problems.",
}

const departmentName = "institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation"
const MAX_SLIDER_DOCTORS = 7

export default async function Page() {

   const departmentDoctors = await listDoctorsByDepartmentSlug(departmentName)
      
        const doctorsData = departmentDoctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
          image: doctor.image || '/assets/images/doc-sample-img.png',
          name: doctor.name,
          speciality: doctor.speciality?.name || '',
          position: doctor.position,
          mainPosition: doctor.mainPosition,
          link: `/doctors/${doctor.slug}`,
        }))
    

  return(
    <>
    <Client doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation" />
    </>
  );
}
