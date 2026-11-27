import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Sedation Dentistry - Rela Hospital",
  description: "Learn about sedation dentistry at Rela Hospital, a technique using controlled sedation to provide anxiety-free, painless dental treatment for patients who fear the dentist.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/sedation-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
