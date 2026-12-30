import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Top Doctors for Interventional Radiology and Imaging Services in Chennai | Dr. Rela Institute, India.',
  description: 'Dr. Deepashree & Dr. Pushparajan Sundarrajan are the top consultants for Interventional Radiology and Imaging Services at Dr. Rela Institute Chennai, India.',
  alternates: { canonical: canonicalUrl('/department/interventional-radiology-and-imaging-services/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('interventional-radiology-and-imaging-services'),
    getPublicDepartmentList(),
    getQuickSearchDepartments(),
  ])

  const departments = departmentRows.map((d) => ({ id: d.departmentId, name: d.name }))

  return (
    <DoctorsListing
      doctors={doctors}
      departments={departments}
      quickSearchDepartments={quickSearchDepartments}
    />
  )
}
