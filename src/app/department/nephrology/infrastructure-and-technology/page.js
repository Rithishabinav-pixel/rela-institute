import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Nephrology Infrastructure & Technology - Rela Hospital",
  description: "Explore the infrastructure and technology used by the Nephrology department at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/nephrology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
