import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "In addition to its own state-of-the-art diagnostic equipment (EMG system, EEG system and evoked potentials device), which are neurological disorders symptom",
  alternates: { canonical: `${SITE_URL}/department/neurology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
