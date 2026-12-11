import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Orthopaedics Infrastructure & Technology - Rela Hospital",
  description: "Explore the medical technology used by the Institute of Orthopaedics at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-orthopaedics/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
