import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Joint Replacement Surgeons in Chennai | Dr. Rela Hospital, India',
  description: 'Best Joint Replacement Surgeon in Chennai - Dr. Ashok S. Gavaskar, provides the best treatment for hip and joint replacement surgery at Rela Institute, with contemporary surgical methods by using most advanced techniques. Read More',
  alternates: { canonical: canonicalUrl('/department/arthroplasty-joint-replacement/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('arthroplasty-joint-replacement'),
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
