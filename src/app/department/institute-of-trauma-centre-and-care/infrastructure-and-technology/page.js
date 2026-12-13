import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Institute of Trauma Centre & Care Infrastructure & Technology - Rela Hospital",
  description: "Explore the infrastructure and technology used by the Institute of Trauma Centre & Care at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-trauma-centre-and-care/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
