import React from 'react'
import Clients from './Clients'
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections'

export const metadata = {
  title: "Liver Diseases and Transplantation in India | Expert Liver Specialists",
  description: "Get expert care for liver diseases and liver transplantation in India at Rela Institute. Trusted specialists and advanced medical facilities.",
}

const departmentName = "institute-of-liver-disease-transplantation"
const MAX_SLIDER_DOCTORS = 7

export default async function page() {

  const departmentDoctors = await listDoctorsByDepartmentSlug(departmentName)

  const doctorsData = departmentDoctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
    image: doctor.image || '/assets/images/doc-sample-img.png',
    name: doctor.name,
    speciality: doctor.speciality?.name || '',
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    link: `/doctors/${doctor.slug}`,
  }))

  return (
    <>
    <Clients doctorsData={doctorsData} />
    <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-liver-disease-transplantation" />
    </>
  )
}
