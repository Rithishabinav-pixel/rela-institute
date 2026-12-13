import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatomegaly Treatment in India (Enlarged Liver Treatment)",
  description: "Dr. Rela Institute is recognized as one of the best liver transplantation hospitals in India, get an appointment for Hepatomegaly treatment (Enlarged Liver)",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatomegaly` },
}

export default function page() {
  return (
    <Client/>
  )
}
