import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Advanced Assisted Reproductive Techniques - Rela Hospital",
  description: "Learn about advanced assisted reproductive techniques at Rela Institute, including Endometrial Receptivity Array (ERA), Ovarian Rejuvenation with Platelet Rich Plasma (PRP), and Stem Cell Therapy (SCT).",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/advanced-assisted-reproductive-techniques` },
}

export default function page() {
  return (
    <Client/>
  )
}
