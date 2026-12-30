import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Liver Anaesthesiology Surgeons in Chennai | Dr. Rela Institute, India',
  description: 'Dr. Rela Hospital has a best team of liver anaesthesia and critical care surgeons who are treating critical care patients. On emergency, meet the top liver anaesthesia and intensive care specialist in Chennai.',
  alternates: { canonical: canonicalUrl('/department/liver-anaesthesia-and-intensive-care/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('liver-anaesthesia-and-intensive-care'),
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
