import React from 'react'
import { listDoctorsByDepartmentSlug, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Surgical Gastroenterology Treatment in Chennai | Gastroentorology Doctors in India',
  description: 'Dr. Rela Hospital has eminent team of surgical gastroenterology specialists who are experts in treating patients suffering with gastro problems. On emergency, meet the top surgical gastroenterologist in Chennai.',
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDoctorsByDepartmentSlug('surgical-gastroenterology-3'),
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
