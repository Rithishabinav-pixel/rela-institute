import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best ENT Doctors in Chennai | ENT Specialist Near Me | Rela',
  description: 'ENT Doctors in Chennai | Find ✓ENT Specialist, ✓ENT Clinics, ✓Ear Specialist | Get Online Booking, Reviews, Photos, Maps for ENT Specialist Near Me in Chennai',
  alternates: { canonical: canonicalUrl('/department/ear-nose-throat/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('ear-nose-throat'),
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
