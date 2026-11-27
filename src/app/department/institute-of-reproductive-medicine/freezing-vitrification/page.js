import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Freezing & Vitrification - Rela Hospital",
  description: "Learn about freezing and vitrification at Rela Institute, including oocyte and sperm freezing, Frozen Embryo Transfer (FET), and social freezing for couples and individuals who wish to postpone pregnancy.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/freezing-vitrification` },
}

export default function page() {
  return (
    <Client/>
  )
}
