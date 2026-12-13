import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Surgical Operative Services - Rela Hospital",
  description: "Laparoscopy is a minimally invasive procedure that is done through small incisions in order to look at organs in the abdominal region and then diagnose the",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/surgical-operative-services` },
}

export default function page() {
  return (
    <Client/>
  )
}
