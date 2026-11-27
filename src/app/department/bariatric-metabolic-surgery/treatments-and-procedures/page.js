import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Bariatric & Metabolic Surgery: Treatments & Procedures - Rela Hospital",
  description: "Explore bariatric and metabolic surgery procedures at Dr. Rela Institute and Medical Centre, including gastric banding, sleeve gastrectomy, gastric bypass, duodenal switch, endoscopic weight-loss procedures, and answers to common patient questions.",
  alternates: { canonical: `${SITE_URL}/department/bariatric-metabolic-surgery/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
