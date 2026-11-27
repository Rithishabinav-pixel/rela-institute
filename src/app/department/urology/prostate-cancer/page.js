import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Prostate Cancer - Rela Hospital",
  description: "Learn about prostate cancer, an uncommon disease in the Asian population, including the role of the prostate gland, risk factors and causes, symptoms, and how it is diagnosed through PSA blood tests, biopsy and imaging.",
  alternates: { canonical: `${SITE_URL}/department/urology/prostate-cancer` },
}

export default function page() {
  return (
    <Client/>
  )
}
