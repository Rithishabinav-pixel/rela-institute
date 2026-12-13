import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "Infrastructure & Technology RVG- chair-side Portable RVG Implant dentistry and zirconia crowns & bridges BPS dentures, IVOCLAR teeth MLIS crowns",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
