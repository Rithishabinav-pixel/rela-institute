import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Pancreas Doctors in Chennai | Pancreatic Transplantation Surgeons in India',
  description: 'Find the best pancreas doctors in Chennai at Rela Hospital. Prof. Mohamed Rela and Dr. Abdul Rahman Hakeem are best pancreatic transplant surgeons providing high-end treatment for the patient suffering with pancreases disease.',
  alternates: { canonical: canonicalUrl('/department/pancreatic-transplantation/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('pancreatic-transplantation'),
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
