import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listPatientExperiencesPublic } from '@/lib/patient-experience'
import { listPatientExperienceCategoriesPublic } from '@/lib/patient-experience-categories'
import TestimonialClient from './TestimonialClient'

export const revalidate = 3600

export const metadata = {
  title: "Patient Experience and Support | Rela Hospital",
  description: "Learn about patient services and support at Rela Hospital, Chennai, and share your feedback about your visit or hospital stay.",
  alternates: { canonical: canonicalUrl('/patient-experience') },
}

export default async function Page() {
  const [initial, categories] = await Promise.all([
    listPatientExperiencesPublic({ cursor: 0, limit: 3 }),
    listPatientExperienceCategoriesPublic(),
  ])

  return <TestimonialClient initial={initial} categories={categories} />
}
