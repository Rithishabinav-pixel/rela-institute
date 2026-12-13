import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "Rela’s advanced infrastructure and technology allows our neonatologists to be as efficient as possible in treating our patients. Computers in the NICU",
  alternates: { canonical: `${SITE_URL}/department/institute-of-advanced-paediatrics/neonatology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
