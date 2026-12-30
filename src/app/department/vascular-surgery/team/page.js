import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Vascular surgery Team - Rela Hospital',
  description: 'Vascular surgery Team - Rela Hospital',
  alternates: { canonical: canonicalUrl('/department/vascular-surgery/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('vascular-surgery'),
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
