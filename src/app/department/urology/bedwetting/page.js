import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Bedwetting: Causes, Risk Factors, and Treatments",
  description: "Bedwetting is the inability to control urination. Nocturnal (nighttime) enuresis is the medical term for bedwetting.",
  alternates: { canonical: `${SITE_URL}/department/urology/bedwetting` },
}

export default function page() {
  return (
    <Client/>
  )
}
