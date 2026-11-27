import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Neurology Infrastructure & Technology - Rela Hospital",
  description: "Learn about the diagnostic equipment and infrastructure supporting the Department of Neurology at Rela Hospital, including EMG, EEG, evoked potentials, imaging, and ICU facilities.",
  alternates: { canonical: `${SITE_URL}/department/neurology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
