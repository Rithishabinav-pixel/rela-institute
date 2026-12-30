import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Abdominal Trauma Surgeon in Chennai | Surgical Treatment for Abdominal Trauma in India',
  description: 'Dr. Rela Hospital has renowned team of abdominal surgeons and specialists who are treating trauma patients. On emergency, meet the top trauma specialist in Chennai. Read More',
  alternates: { canonical: canonicalUrl('/department/abdominal-trauma/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('abdominal-trauma'),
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
