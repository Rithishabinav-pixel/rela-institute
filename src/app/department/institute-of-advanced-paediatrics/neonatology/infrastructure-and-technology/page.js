import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Neonatology Infrastructure and Technology - Rela Hospital",
  description: "Infrastructure and technology supporting the Neonatology unit at the Institute of Advanced Paediatrics, Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-advanced-paediatrics/neonatology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
