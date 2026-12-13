import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Treatments and Procedures - Rela Hospital",
  description: "OPD Procedures:",
  alternates: { canonical: `${SITE_URL}/department/ear-nose-throat/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
