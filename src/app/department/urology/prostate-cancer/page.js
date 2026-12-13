import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Prostate Cancer - Rela Hospital",
  description: "Prostate cancer is an uncommon disease in the Asian population.",
  alternates: { canonical: `${SITE_URL}/department/urology/prostate-cancer` },
}

export default function page() {
  return (
    <Client/>
  )
}
