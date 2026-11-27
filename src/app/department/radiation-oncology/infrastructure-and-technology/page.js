import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Radiation Oncology Infrastructure & Technology - Rela Hospital",
  description: "Explore the advanced infrastructure and technology used by the Radiation Oncology department at Rela Hospital, including the TrueBeam linear accelerator and brachytherapy.",
  alternates: { canonical: `${SITE_URL}/department/radiation-oncology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
