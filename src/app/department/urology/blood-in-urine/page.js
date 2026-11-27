import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Blood in Urine - Rela Hospital",
  description: "Understand the causes of visible and microscopic blood in urine (haematuria), how urologists investigate it, and why treatment of haematuria depends on the underlying cause.",
  alternates: { canonical: `${SITE_URL}/department/urology/blood-in-urine` },
}

export default function page() {
  return (
    <Client/>
  )
}
