import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Cardiac Sciences Achievements - Rela Hospital",
  description: "Key achievements of the Institute of Cardiac Sciences at Dr. Rela Institute, including cardiovascular thoracic surgery and cardiology milestones with success rates on par with global benchmarks.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
