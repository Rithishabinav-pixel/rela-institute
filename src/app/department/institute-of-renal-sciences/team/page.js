import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Specialists in Renal Science, Chennai | Dr. Rela Hospital, India',
  description: 'Get the best treatment under Renal Science at Dr. Rela Institute, which is having the expertise team like Dr. Gomathy Narasimhanand, Dr. Jagdish K and others are the HPB surgery specialists and renal transplantation in Chennai.',
  alternates: { canonical: canonicalUrl('/department/institute-of-renal-sciences/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('institute-of-renal-sciences'),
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
