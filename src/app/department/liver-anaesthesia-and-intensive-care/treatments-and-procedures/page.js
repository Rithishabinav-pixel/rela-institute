import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Anaesthesia and Intensive Care: Treatments and Procedures - Rela Hospital",
  description: "Learn about the diseases and conditions affecting the liver, and the treatments and procedures offered at Rela Hospital's Liver Anaesthesia and Intensive Care department.",
  alternates: { canonical: `${SITE_URL}/department/liver-anaesthesia-and-intensive-care/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
