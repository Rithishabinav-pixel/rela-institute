import React from 'react'
import Clients from './Clients'
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'


const departmentName = "evening-clinic"
const MAX_SLIDER_DOCTORS = 7

export default async function page() {

    const departmentDoctors = await listDoctorsByDepartmentSlug(departmentName)
  
    const doctorsData = departmentDoctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
      image: doctor.image || '/assets/images/doc-sample-img.png',
      name: doctor.name,
      speciality: doctor.speciality?.name || '',
      position: doctor.position,
      link: `/doctors/${doctor.slug}`,
    }))

  return (
    <>
    <Clients doctorsData={doctorsData}/>
    </>
  )
}
