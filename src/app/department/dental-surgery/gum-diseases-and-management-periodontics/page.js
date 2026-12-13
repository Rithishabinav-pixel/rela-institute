import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Periodontal Disease Treatment in Chennai | Dr. Rela Institute, India",
  description: "Get Periodontal Disease Treatment in Chennai at Rela Hospital. Expert team of periodontists treat patients with dental issues.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/gum-diseases-and-management-periodontics` },
}

export default function page() {
  return (
    <Client/>
  )
}
