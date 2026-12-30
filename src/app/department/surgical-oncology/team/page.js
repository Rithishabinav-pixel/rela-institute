import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Surgical Oncology Specialists in Chennai | Dr. P. Saravanan - Oncologist, India',
  description: 'Rela Institute has a team of highly specialized surgical oncologists in Chennai. Dr. P. Saravanan is expert in treating cancer patients with well-advanced surgical treatments for various cancer tumors.',
  alternates: { canonical: canonicalUrl('/department/surgical-oncology/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('surgical-oncology'),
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
