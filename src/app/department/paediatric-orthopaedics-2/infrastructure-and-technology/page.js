import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Orthopaedics Infrastructure & Technology - Rela Hospital",
  description: "Explore the infrastructure and technology used by the Paediatric Orthopaedics department at Rela Hospital, including MRI, CT and musculoskeletal ultrasound, and a theatre complex with C-Arm imaging.",
  alternates: { canonical: `${SITE_URL}/department/paediatric-orthopaedics-2/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
