import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Cardiac anesthesia Doctors in Chennai | Cardiothoracic Anaesthesia Specialist in India',
  description: 'Dr. Rela Hospital has renowned team of cardiothoracic anaesthesia doctors in chennai who are experts in treating cardiothorasic patients. On emergency, meet the top CT specialists in Chennai.',
  alternates: { canonical: canonicalUrl('/department/cardiothoracic-anaesthesia/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('cardiothoracic-anaesthesia'),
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
