import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDoctorsPublic, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: "Best Doctors in Chennai | Book Appointment at Rela Hospital",
  description: "Find specialist doctors at Rela Hospital in Chromepet, Chennai. Search by name or department, view doctor profiles and book an appointment.",
  alternates: { canonical: canonicalUrl('/doctors') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDoctorsPublic({}),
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
