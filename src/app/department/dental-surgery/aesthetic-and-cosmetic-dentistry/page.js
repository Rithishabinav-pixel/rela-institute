import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Aesthetic & Cosmetic Dentistry - Rela Hospital",
  description: "Learn about aesthetic and cosmetic dentistry at Rela Hospital, including teeth whitening, micro and macro-abrasion, veneers, tooth-coloured fillings, gum contouring and dental jewellery.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/aesthetic-and-cosmetic-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
