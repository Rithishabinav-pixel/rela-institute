import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Blood Cancer Doctors in Chennai | Dr. Rela Institute, India',
  description: 'Dr. Rela Institute has a multidisciplinary team of doctors in Chennai who treat each cancer patient with utmost care.',
  alternates: { canonical: canonicalUrl('/department/clinical-haematology-bmt-and-cellular-therapy/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('clinical-haematology-bmt-and-cellular-therapy'),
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
