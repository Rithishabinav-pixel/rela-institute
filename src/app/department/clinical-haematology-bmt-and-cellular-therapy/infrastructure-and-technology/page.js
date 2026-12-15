import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "Our department is supported by state-of-the-art facilities, including round-the-clock critical care, blood bank, laboratory services and advanced radiology at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/clinical-haematology-bmt-and-cellular-therapy/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
