import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Wilson's Disease - Rela Hospital",
  description: "Learn about Wilson's disease, a rare inherited copper storage disorder, including its symptoms, causes, diagnosis, treatment and self-care, with answers to frequently asked questions.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/wilson-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
