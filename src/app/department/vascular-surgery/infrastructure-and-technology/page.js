import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "Rela Hospital's vascular surgical department houses the very best in medical equipment, from High-Tech labs that diagnose conditions accurately to the latest surgical equipment.",
  alternates: { canonical: `${SITE_URL}/department/vascular-surgery/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
