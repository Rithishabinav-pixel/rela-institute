import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import Clients from './client'
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Evening Clinic - Rela Hospital",
  description: "Consult experienced specialists across multiple departments at Rela Hospital's Evening Clinic, Monday to Saturday 5:30 PM to 8:30 PM, with reduced waiting times.",
  alternates: { canonical: canonicalUrl('/department/evening-clinic') },
}


const departmentName = "evening-clinic"
const MAX_SLIDER_DOCTORS = 7

export default async function page() {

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
    <Clients teamLink={getDepartmentTeamLink("evening-clinic")} doctorsData={doctorsData}/>
    </>
  )
}
