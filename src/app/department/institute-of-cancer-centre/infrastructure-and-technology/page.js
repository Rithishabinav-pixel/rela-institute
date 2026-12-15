import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "The TrueBeam System, PET-CT and Mammogram at Rela Hospital's Institute of Cancer Centre help deliver precise, early and effective cancer diagnosis and treatment.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cancer-centre/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
