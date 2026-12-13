import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Cardiology Infrastructure & Technology - Rela Hospital",
  description: "Explore the infrastructure and technology used by the Paediatric Cardiology department at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/paediatric-cardiology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
