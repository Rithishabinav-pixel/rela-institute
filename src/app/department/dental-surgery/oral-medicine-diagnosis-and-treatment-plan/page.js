import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Oral Diagnosis and Treatment in Chennai | Dr. Rela Institute, India",
  description: "Rela Hospital provides the best Oral Medicine- Diagnosis Treatment Plan for patients suffering from dental problems",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/oral-medicine-diagnosis-and-treatment-plan` },
}

export default function page() {
  return (
    <Client/>
  )
}
