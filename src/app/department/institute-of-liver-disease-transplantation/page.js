import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import Clients from './Clients'
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Liver Diseases and Transplantation in India | Expert Liver Specialists",
  description: "Get expert care for liver diseases and liver transplantation in India at Rela Institute. Trusted specialists and advanced medical facilities.",
  alternates: { canonical: canonicalUrl('/department/institute-of-liver-disease-transplantation') },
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
    link: `/doctor/${doctor.slug}`,
  }))

  return (
    <>
    <Clients teamLink={getDepartmentTeamLink("institute-of-liver-disease-transplantation")} doctorsData={doctorsData} />
    <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-liver-disease-transplantation" />
    </>
  )
}
