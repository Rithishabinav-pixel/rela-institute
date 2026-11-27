import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Psychiatry and Psychotherapy: Treatments & Procedures - Rela Hospital",
  description: "Learn about the mental health conditions managed and treated by the Psychiatry and Psychotherapy department at Dr. Rela Institute and Medical Centre, including mood disorders, de-addiction, child and geriatric psychiatry, and psychological support services.",
  alternates: { canonical: `${SITE_URL}/department/psychiatry-and-psychotherapy/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
