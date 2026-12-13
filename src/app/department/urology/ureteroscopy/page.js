import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ureteroscopy - Rela Hospital",
  description: "You have been advised this operation because of stone in ureter or kidney.",
  alternates: { canonical: `${SITE_URL}/department/urology/ureteroscopy` },
}

export default function page() {
  return (
    <Client/>
  )
}
