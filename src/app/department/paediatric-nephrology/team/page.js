import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Paediatric Nephrology Surgeons in Chennai | Paediatric Nephrology Treatment in India',
  description: 'Dr. Rela Hospital has renowned team of paediatric nephrology surgeons and specialists who are treating paediatric patients. On emergency, meet the top paediatric nephrology specialist in Chennai.',
  alternates: { canonical: canonicalUrl('/department/paediatric-nephrology/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('paediatric-nephrology'),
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
