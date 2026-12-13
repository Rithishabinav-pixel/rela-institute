import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Aesthetic and Cosmetic Dentistry in Chennai | Dr. Rela Hospital, India",
  description: "Get the best smile from latest aesthetic and cosmetic dentistry services at Dr. Rela Institute, Chennai.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/aesthetic-and-cosmetic-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
