import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Laser Assisted Hatching (LAH) - Rela Hospital",
  description: "The laser assisted hatching is an advanced and sophisticated additional lab technique designed to improve the efficiency of assisted reproductive technology",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/laser-assisted-hatching-lah` },
}

export default function page() {
  return (
    <Client/>
  )
}
