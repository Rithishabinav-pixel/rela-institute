import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Achievements - Rela Hospital",
  description: "Achievements Successfully completed over 800 Cath procedures since inception of the hospital, that includes 700 coronary angiograms, over 100 PTCA",
  alternates: { canonical: `${SITE_URL}/department/cardiology/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
