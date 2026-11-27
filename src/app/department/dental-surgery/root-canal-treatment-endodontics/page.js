import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Root Canal Treatment – Endodontics - Rela Hospital",
  description: "Learn about Root Canal Treatment at Rela Hospital, an elaborate and deep debridement of the tooth and its roots for very painful dental cavities, performed painlessly using modern technology like Apex Locators and Endomotors.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/root-canal-treatment-endodontics` },
}

export default function page() {
  return (
    <Client/>
  )
}
