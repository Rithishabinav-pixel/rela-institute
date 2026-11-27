import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Gum Diseases and Management – Periodontics - Rela Hospital",
  description: "Learn about gum disease treatment and management at Rela Hospital, including supra and subgingival scaling, flap surgery and curettage, and gingivectomy for periodontal health.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/gum-diseases-and-management-periodontics` },
}

export default function page() {
  return (
    <Client/>
  )
}
