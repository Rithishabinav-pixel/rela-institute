import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Achievements - Rela Hospital",
  description: "Some of our achievement are listed here but then our ultimate achievement is the smile on yourinfant’s lips and your face.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-advanced-paediatrics/neonatology/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
