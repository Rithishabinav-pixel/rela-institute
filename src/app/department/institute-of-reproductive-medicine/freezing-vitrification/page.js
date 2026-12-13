import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Freezing & Vitrification - Rela Hospital",
  description: "Under this technique, the women’s mature eggs or oocytes will be preserved by using either a controlled-rate or slow-cooling method known as vitrification.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/freezing-vitrification` },
}

export default function page() {
  return (
    <Client/>
  )
}
