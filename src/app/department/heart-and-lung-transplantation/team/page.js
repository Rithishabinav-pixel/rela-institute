import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Heart and Lung Transplant Surgeon in Chennai | Dr. Rela Hospital',
  description: 'Finding for the Best Heart and Lung Transplant Surgeons in Chennai? Dr. Rela Institute has a dedicated team in heart and lung transplant department, who are providing the best treatment for the patients in Critical Care Units.',
  alternates: { canonical: canonicalUrl('/department/heart-and-lung-transplantation/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('heart-and-lung-transplantation'),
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
