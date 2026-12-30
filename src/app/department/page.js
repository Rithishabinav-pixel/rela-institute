import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { getDepartmentListingCards } from '@/lib/departments'
import DepartmentListing from './DepartmentListing'

export const revalidate = 3600

export const metadata = {
  title: "Medical Departments | Rela Hospital Chennai",
  description: "Browse medical and surgical departments at Rela Hospital, Chennai, including liver, heart, kidney and neuro care, and find the right specialist.",
  alternates: { canonical: canonicalUrl('/department') },
}

export default async function Page() {
  const departments = await getDepartmentListingCards()

  return (
    <DepartmentListing departments={departments}/>
  )
}
