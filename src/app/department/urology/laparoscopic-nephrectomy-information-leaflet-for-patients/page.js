import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Laparoscopic Nephrectomy Information Leaflet for Patients - Rela Hospital",
  description: "A patient information leaflet on laparoscopic nephrectomy covering what the procedure involves, preparation, what happens during and after surgery, risks, benefits and alternatives.",
  alternates: { canonical: `${SITE_URL}/department/urology/laparoscopic-nephrectomy-information-leaflet-for-patients` },
}

export default function page() {
  return (
    <Client/>
  )
}
