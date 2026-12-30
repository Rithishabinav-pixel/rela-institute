import React from 'react'
import SearchClient from './SearchClient'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Search Doctors, Treatments & Specialities | Rela Hospital Chennai",
  description: "Explore doctors, medical specialities, treatments and healthcare services at Rela Hospital Chennai. Find relevant medical information and care options.",
  alternates: { canonical: canonicalUrl('/search') },
  robots: { index: false, follow: false },
}

export default function page() {
  return (
    <SearchClient/>
  )
}
