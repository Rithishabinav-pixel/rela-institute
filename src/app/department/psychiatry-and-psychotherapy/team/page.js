import React from 'react'
import { listDoctorsByDepartmentSlug, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Psychiatric Treatment in Chennai | Psychiatric Doctor in India',
  description: 'Dr. Rela Hospital has renowned team of best psychiatrists and specialist who are treating patients. On emergency, meet the top psychiatrist in Chennai.',
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDoctorsByDepartmentSlug('psychiatry-and-psychotherapy'),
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
