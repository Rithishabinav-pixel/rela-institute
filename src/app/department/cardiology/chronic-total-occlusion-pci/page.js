import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Chronic Total Occlusion PCI - Rela Hospital",
  description: "Learn about Chronic Total Occlusion PCI at Rela Hospital, a specialised procedure used to reopen coronary arteries that have been completely blocked for more than three months using antegrade and retrograde catheter techniques.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/chronic-total-occlusion-pci` },
}

export default function page() {
  return (
    <Client/>
  )
}
