import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Interventional Radiology and Imaging Infrastructure & Technology - Rela Hospital",
  description: "Explore the radiology and imaging infrastructure at Rela Hospital, including computerized radiography, ultrasound, digital mammography, 128-slice CT and 3 Tesla MRI services.",
  alternates: { canonical: `${SITE_URL}/department/interventional-radiology-and-imaging-services/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
