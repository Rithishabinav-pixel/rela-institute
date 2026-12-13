import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Sedation Dental Treatment in Chennai | Dr. Rela Institute, India",
  description: "Sedation Dental Treatment in Chennai at Rela Hospital offers a peaceful and painless dental treatment through sedation. You need not worry about the painful procedure.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/sedation-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
