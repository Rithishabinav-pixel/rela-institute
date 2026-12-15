import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Clinical Hematology, BMT and Cellular Therapy: Diseases and Conditions - Rela Hospital",
  description: "Learn about the blood disorders we treat and the services offered by the Department of Clinical Hematology, BMT and Cellular Therapy at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/clinical-haematology-bmt-and-cellular-therapy/diseases-and-conditions` },
}

export default function page() {
  return (
    <Client/>
  )
}
