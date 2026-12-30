import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listDepartmentTeamDoctors, getQuickSearchDepartments } from '@/lib/doctors'
import { getPublicDepartmentList } from '@/lib/departments'
import DoctorsListing from './DoctorsListing'

export const revalidate = 3600

export const metadata = {
  title: 'Women’s Health Specialists in Chennai | Dr. Rela Hospital, India',
  description: 'Get the best treatment for women’s health at Dr. Rela Hospital, which is having the expertise team like Dr. G. Buvaneswari, Dr. G. Shanthi and others are the specialists in reproductive medicine and best doctors for obstetrics and gynecology in Chennai.',
  alternates: { canonical: canonicalUrl('/department/institute-of-womens-health/team') },
}



export default async function Page() {
  const [doctors, departmentRows, quickSearchDepartments] = await Promise.all([
    listDepartmentTeamDoctors('institute-of-womens-health'),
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
