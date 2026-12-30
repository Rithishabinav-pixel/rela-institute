import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDoctorsPublic, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Find Doctors in Chennai - Rela Hospital',
  description: 'Discover expert doctors in Chennai at Rela Hospital. Experience top-notch medical services, including HPB surgery, liver transplantation, and trauma care. Book your appointment now.',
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
