import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Laparoscopic nephrectomy Information leaflet for patients - Rela Hospital",
  description: "You have been advised to have a nephrectomy by your urologist. This leaflet explains about the procedure and what to expect from the operation. This",
  alternates: { canonical: `${SITE_URL}/department/urology/laparoscopic-nephrectomy-information-leaflet-for-patients` },
}

export default function page() {
  return (
    <Client/>
  )
}
