import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Best Spine Surgeons in Chennai | Surgical Spine Treatment in India',
  description: 'Dr. Rela Hospital has renowned team of spine surgery specialists who are experts in treating patients suffering with spine problems. On emergency, meet the top spine surgeons in Chennai.',
  alternates: { canonical: canonicalUrl('/department/neuro-spine/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('neuro-spine'),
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
