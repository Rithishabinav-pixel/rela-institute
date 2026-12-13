import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Treatments and Procedures - Rela Hospital",
  description: "Treatments & Procedures Diabetes and diabetes related complications Inpatient diabetes management Transplant endocrinology and diabetology Metabolic",
  alternates: { canonical: `${SITE_URL}/department/endocrinology-and-diabetology/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
