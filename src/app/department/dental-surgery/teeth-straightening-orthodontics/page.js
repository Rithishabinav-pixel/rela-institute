import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Teeth Straightening – Orthodontics - Rela Hospital",
  description: "Learn about teeth straightening treatments at Rela Hospital, including metal and ceramic braces, lingual orthodontics, Invisalign/Carealign, orthognathic surgery and adult orthodontics.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/teeth-straightening-orthodontics` },
}

export default function page() {
  return (
    <Client/>
  )
}
