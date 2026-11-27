import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infectious Disease: Treatments & Procedures - Rela Hospital",
  description: "Learn how infectious diseases are diagnosed and treated at Dr. Rela Institute and Medical Centre, including laboratory tests, imaging scans, biopsies, antibiotics, antivirals, antifungals, and prevention strategies.",
  alternates: { canonical: `${SITE_URL}/department/infectious-disease/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
