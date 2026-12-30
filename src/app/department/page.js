import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { getDepartmentListingCards } from '@/lib/departments'
import DepartmentListing from './DepartmentListing'

export const revalidate = 3600

export const metadata = {
  title: 'Departments - Rela Hospital',
  description: 'Departments Archive - Rela Hospital',
  alternates: { canonical: canonicalUrl('/department') },
}

export default async function Page() {
  const departments = await getDepartmentListingCards()

  return (
    <DepartmentListing departments={departments}/>
  )
}
