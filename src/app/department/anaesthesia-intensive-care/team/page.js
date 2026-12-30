import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Anaesthesiology and Critical Care Surgeons in India | Dr. Rela Institute, Chennai',
  description: 'Dr. Rela Hospital has a best team of anaesthesia and critical care surgeons who are treating critical care patients. On emergency, meet the top anaesthesia and critical care specialist in Chennai. Read More',
  alternates: { canonical: canonicalUrl('/department/anaesthesia-intensive-care/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('anaesthesia-intensive-care'),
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
