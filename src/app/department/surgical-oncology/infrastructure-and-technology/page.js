import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Surgical Oncology Hospital in Chennai | Best Oncology Department in India",
  description: "Best department of Surgical Oncology at Rela Institute boasts the world-class infrastructure and technology provides best results for patients with cancer.",
  alternates: { canonical: `${SITE_URL}/department/cardiothoracic-anaesthesia/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
