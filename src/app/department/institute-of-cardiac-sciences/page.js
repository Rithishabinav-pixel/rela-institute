import React from 'react'
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections'
import Client from './client'

export const metadata = {
  title: "Best Cardiologist Treatment In India | Dr. Rela Institute",
  description: "Dr. Rela Hospital provides the best cardiac treatment services. Our Cardiologists provides world class heart disease treatment to patients.",
}

const departmentName = "institute-of-cardiac-sciences"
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
    <Client  doctorsData={doctorsData}/>
    <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-cardiac-sciences" />
    </>
  );
}
