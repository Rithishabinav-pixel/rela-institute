import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Root Canal Treatment in Chennai | Dr. Rela Hospital, India.",
  description: "Root Canal Treatment in Chennai at Rela Hospital, is provided by the best Endodontist Specialist who gives the most painless Root Canal Treatment using the advanced treatment technologies",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/root-canal-treatment-endodontics` },
}

export default function page() {
  return (
    <Client/>
  )
}
