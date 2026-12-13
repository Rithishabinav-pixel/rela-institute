import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Treatments And Procedures - Rela Hospital",
  description: "Dr. Rela Hospital Cardiothoracic anaesthesia team provide 24/7 services to a broad range of contemporary and novel procedures in the field of Cardiothoracic",
  alternates: { canonical: `${SITE_URL}/department/cardiothoracic-anaesthesia/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
