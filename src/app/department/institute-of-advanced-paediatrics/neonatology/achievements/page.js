import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Neonatology Achievements - Rela Hospital",
  description: "Achievements of the Neonatology team at the Institute of Advanced Paediatrics, Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-advanced-paediatrics/neonatology/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
