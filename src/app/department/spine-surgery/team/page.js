import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Spine Surgery Doctors | Orthopedic Surgeon Near Me | Rela',
  description: 'Best Spine Surgery Doctors in Chennai. Book Doctor\'s Appointment Online, User feedbacks of Dr. Parthasarathy Spine Surgery Specialist, Chennai | Orthopedic Surgeon Near Me',
  alternates: { canonical: canonicalUrl('/department/spine-surgery/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('spine-surgery'),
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
