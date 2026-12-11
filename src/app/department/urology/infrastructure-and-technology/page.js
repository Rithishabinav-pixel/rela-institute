import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urology Infrastructure & Technology - Rela Hospital",
  description: "Explore the advanced infrastructure and technology used by the Urology department at Rela Hospital, including laser lithotripsy, urodynamics, flexible ureteroscopy and advanced uro-radiology interventions.",
  alternates: { canonical: `${SITE_URL}/department/urology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
