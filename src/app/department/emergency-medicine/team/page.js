import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Top Emergency Specialists in Chennai | Dr. Rela Institute, India.',
  description: 'Our international emergency medicine specialists : Dr. Sai Surendar, Dr. Imran Shaik Azeez, Dr. M. Divya Bharathi, Dr. Mohanna Priyan helps us provide personalised and prompt emergency medical care to all our patients at Rela Institute in Chennai, India.',
  alternates: { canonical: canonicalUrl('/department/emergency-medicine/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('emergency-medicine'),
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
