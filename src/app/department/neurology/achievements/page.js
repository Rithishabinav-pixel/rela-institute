import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Achievements - Rela Hospital",
  description: "Key achievements of the Neurology department at Rela Institute, including emergency stroke services, neurointerventional procedures, Botox treatment outcomes, and 24/7 plasma exchange facilities.",
  alternates: { canonical: `${SITE_URL}/department/neurology/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
