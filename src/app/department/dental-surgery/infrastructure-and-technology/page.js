import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Dental Surgery Infrastructure & Technology - Rela Hospital",
  description: "Infrastructure and technology used by the Dental Surgery department at Rela Hospital, including chair-side and portable RVG, implant dentistry with zirconia crowns and bridges, BPS dentures, CAD-CAM assisted invisible braces, and other advanced dental equipment.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
