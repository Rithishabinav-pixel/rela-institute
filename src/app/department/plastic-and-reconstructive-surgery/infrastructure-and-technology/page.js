import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Plastic and Reconstructive Surgery Infrastructure & Technology - Rela Hospital",
  description: "Learn about the infrastructure and technology at the Department of Plastic and Reconstructive Surgery at Rela Hospital, built on advanced models of patient care.",
  alternates: { canonical: `${SITE_URL}/department/plastic-and-reconstructive-surgery/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
