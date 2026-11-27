import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Cardiology Infrastructure, Technology & Diagnostic Procedures - Rela Hospital",
  description: "Explore the diagnostic procedures and technology used by the Cardiology department at Rela Hospital, including ECG, echocardiography, cardiac CT, Holter monitoring and PET scans.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
