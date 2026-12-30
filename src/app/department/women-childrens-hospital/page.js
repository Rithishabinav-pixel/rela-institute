import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections'
import Client from './client'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Women & Children's Hospital - Rela Hospital",
  description: "Rela Hospital's Women & Children's Hospital brings together compassionate care and expertise for women's health and paediatric care under one roof.",
  alternates: { canonical: canonicalUrl('/department/women-childrens-hospital') },
}

const WomendepartmentName = "institute-of-womens-health"
const ChildrendepartmentName = "women-childrens-hospital"

const MAX_SLIDER_DOCTORS = 7



export default async function Page() {

    const WomendepartmentDoctors = await listDoctorsByDepartmentSlug(WomendepartmentName);
    const ChildrendepartmentDoctors = await listDoctorsByDepartmentSlug(ChildrendepartmentName);

  
    const WomendoctorsData = WomendepartmentDoctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
      image: doctor.image || '/assets/images/doc-sample-img.png',
      name: doctor.name,
      speciality: doctor.speciality?.name || '',
      position: doctor.position,
      mainPosition: doctor.mainPosition,
      link: `/doctor/${doctor.slug}`,
    }))

    const ChildrendoctorsData = ChildrendepartmentDoctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
      image: doctor.image || '/assets/images/doc-sample-img.png',
      name: doctor.name,
      speciality: doctor.speciality?.name || '',
      position: doctor.position,
      mainPosition: doctor.mainPosition,
      link: `/doctor/${doctor.slug}`,
    }))

  return <Client teamLink={getDepartmentTeamLink("women-childrens-hospital")} womenExperts={WomendoctorsData} childrenExpert={ChildrendoctorsData} />;
}
