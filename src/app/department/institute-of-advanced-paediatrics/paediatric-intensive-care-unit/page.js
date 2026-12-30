import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections'
import Client from './client'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Paediatric Intensive Care Unit - Rela Hospital",
  description: "Welcome to Our Pediatric Intensive Care Unit (PICU) where we provide specialized care for Critically ill children and adolescents upto 18 years – The little Champs.",
  alternates: { canonical: canonicalUrl('/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit') },
}

const departmentName = "institute-of-advanced-paediatrics/paediatric-intensive-care-unit"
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
  

  return <Client teamLink={getDepartmentTeamLink("institute-of-advanced-paediatrics/paediatric-intensive-care-unit")} doctorsData={doctorsData} />;
}
