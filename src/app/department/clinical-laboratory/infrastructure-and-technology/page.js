import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "Infrastructure & Technology Clinical labs Histopathology Cytopathology Microbiology Serology Clinical chemistry Haematology Coagulation Clinical Pathology",
  alternates: { canonical: `${SITE_URL}/department/clinical-laboratory/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
