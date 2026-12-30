import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listAllTestimonialsPublic } from '@/lib/testimonials'
import { listTestimonialCategoriesPublic } from '@/lib/testimonial-categories'
import TestimonialClient from './TestimonialClient'

export const revalidate = 3600

export const metadata = {
  title: "Rela Hospital Reviews and Patient Testimonials",
  description: "Read reviews and testimonials from patients and families about their treatment and care experience at Rela Hospital, Chennai.",
  alternates: { canonical: canonicalUrl('/testimonials-and-reviews') },
}

export default async function Page() {
  const [initial, categories] = await Promise.all([
    listAllTestimonialsPublic({ cursor: 0, limit: 3 }),
    listTestimonialCategoriesPublic(),
  ])

  return <TestimonialClient initial={initial} categories={categories} />
}
