import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Teeth Replacement – Prosthodontics - Rela Hospital",
  description: "Explore teeth replacement options at Rela Hospital's Department of Prosthodontics, including titanium implants, zirconia crowns and bridges, MLIS crowns, dentures and full mouth rehabilitation.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/teeth-replacement-prosthodontics` },
}

export default function page() {
  return (
    <Client/>
  )
}
