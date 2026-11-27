import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Laser Assisted Hatching (LAH) - Rela Hospital",
  description: "Learn about Laser Assisted Hatching (LAH) at Rela Institute, an advanced lab technique using cutting-edge laser technology to improve the efficiency of IVF/ICSI procedures by helping the embryo hatch from the zona pellucida.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/laser-assisted-hatching-lah` },
}

export default function page() {
  return (
    <Client/>
  )
}
