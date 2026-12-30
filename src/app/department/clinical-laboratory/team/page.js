import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Clinical Laboratory Specialist in Chennai | Best Clinical Laboratory Services in India',
  description: 'Dr. Rela Hospital has eminent team of clinical laboratory specialists in chennai who are providing best clinical laboratory services. On emergency, meet the top clinical laboratory specialists in india.',
  alternates: { canonical: canonicalUrl('/department/clinical-laboratory/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('clinical-laboratory'),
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
