import React from 'react'
import { listDoctorsByDepartmentSlug, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Top Specialists in Obstetrics and Gynecology, Chennai | Dr. Rela Institute, India',
  description: 'Dr. G. Buvaneswari and Dr. Radhakrishnan are the best doctors in Obstetrics and Gynecology available at Dr. Rela Hospital, Chennai.',
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDoctorsByDepartmentSlug('institute-of-reproductive-medicine'),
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
