import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Chronic Total Occlusion PCI - Rela Hospital",
  description: "A Chronic Total Occlusion Percutaneous Coronary Intervention is done to clear blockages that have been present for more than 3 months, often a result of",
  alternates: { canonical: `${SITE_URL}/department/cardiology/chronic-total-occlusion-pci` },
}

export default function page() {
  return (
    <Client/>
  )
}
