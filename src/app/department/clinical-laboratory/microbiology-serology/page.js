import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Microbiology & Serology - Rela Hospital",
  description: "The department offers specialized diagnostic services in the areas of",
  alternates: { canonical: `${SITE_URL}/department/clinical-laboratory/microbiology-serology` },
}

export default function page() {
  return (
    <Client/>
  )
}
