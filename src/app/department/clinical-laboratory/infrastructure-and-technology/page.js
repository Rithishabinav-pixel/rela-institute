import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Clinical Laboratory Infrastructure & Technology - Rela Hospital",
  description: "Explore the clinical laboratory infrastructure at Rela Hospital, including histopathology, cytopathology, microbiology, serology, haematology and molecular diagnostics equipment used for accurate diagnosis.",
  alternates: { canonical: `${SITE_URL}/department/clinical-laboratory/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
