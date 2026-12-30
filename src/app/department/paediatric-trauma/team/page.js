import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Paediatric Trauma Surgeon in Chennai | Surgical Treatment for Paediatric Trauma in India',
  description: 'Dr. Rela Hospital has renowned team of paediatric trauma surgeons who are experts in treating paediatric trauma patients. On emergency, meet the top paediatric trauma specialist in Chennai.',
  alternates: { canonical: canonicalUrl('/department/paediatric-trauma/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('paediatric-trauma'),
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
