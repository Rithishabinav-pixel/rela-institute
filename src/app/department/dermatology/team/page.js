import React from 'react'
import { listDoctorsByDepartmentSlug, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Dermatologist in Chennai | Skin Doctor Near Me | Rela',
  description: 'Book an Appointment with the best dermatologist in Chennai, India. View Doctor\'s List, Timings, Appointment, and more | List of Top Female Skin Doctor Near Me',
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDoctorsByDepartmentSlug('dermatology'),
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
