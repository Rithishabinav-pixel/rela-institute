import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Endocrine Surgery Infrastructure & Technology - Rela Hospital",
  description: "Learn about the infrastructure, equipment and unique features that support critical care for patients of the Endocrine Surgery department at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/endocrine-surgery/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
