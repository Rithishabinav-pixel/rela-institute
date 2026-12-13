import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Pregnancy Oral Care Treatment in India | Dr. Rela Institute, Chennai",
  description: "At Rela Hospital, our team of dentists take special care in dentistry treatments. They take caution in providing dental treatment to patients with medical disorders, especially for pregnancy oral care treatment",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/special-care-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
