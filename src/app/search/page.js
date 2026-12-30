import React from 'react'
import SearchClient from './SearchClient'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Search - Rela Hospital",
  description: "Search Rela Hospital's website for doctors, departments, health packages, articles and more.",
  alternates: { canonical: canonicalUrl('/search') },
}

export default function page() {
  return (
    <SearchClient/>
  )
}
