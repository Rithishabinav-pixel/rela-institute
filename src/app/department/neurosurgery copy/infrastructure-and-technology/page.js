import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Neurosurgery Infrastructure & Technology - Rela Hospital",
  description: "Explore the advanced infrastructure and technology used by the Neurosurgery department at Rela Hospital, including neuro navigation, intraoperative monitoring and minimally invasive spine procedures.",
  alternates: { canonical: `${SITE_URL}/department/neurosurgery/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
