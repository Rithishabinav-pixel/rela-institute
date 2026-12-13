import React from 'react'
import { listDoctorsByDepartmentSlug, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Hepatologist in Chennai | Top Hepatology Doctor Near Me',
  description: 'Dr. Rela Hospital has an eminent team of hepatologists in Chennai. Book an appointment with our best hepatology doctors in India.',
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDoctorsByDepartmentSlug('hepatology-medical-gastroenterology'),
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
