import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Ortho Doctor Near Me | Orthopedic Surgeon | Rela Hospital',
  description: 'Find ✓Ortho Doctor Near Me, ✓Orthopedic Doctor Near Me | Book an Appointment with an Orthopedic surgeon (View Doctor\'s List, Timings, Appointment, and more)',
  alternates: { canonical: canonicalUrl('/department/institute-of-orthopaedics/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('institute-of-orthopaedics'),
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
