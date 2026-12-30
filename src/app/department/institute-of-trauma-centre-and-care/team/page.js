import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Trauma Specialists in Chennai | Dr. Rela Hospital, India',
  description: 'Get the best treatment for trauma in Chennai at Dr. Rela Institute, which is having the expertise team named, Dr. A. Arul Mozhi Mangai, Dr. Abdul Rahman Hakeem and others are the specialists in abdominal trauma and plastic & reconstructive surgery in Chennai',
  alternates: { canonical: canonicalUrl('/department/institute-of-trauma-centre-and-care/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('institute-of-trauma-centre-and-care'),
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
