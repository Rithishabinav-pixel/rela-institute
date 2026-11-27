import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Endocrinology and Diabetology: Treatments & Procedures - Rela Hospital",
  description: "Explore the range of hormonal and metabolic conditions managed by the Endocrinology and Diabetology team at Dr. Rela Institute, including diabetes, thyroid disorders, PCOS, osteoporosis, adrenal gland disorders, and more.",
  alternates: { canonical: `${SITE_URL}/department/endocrinology-and-diabetology/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
