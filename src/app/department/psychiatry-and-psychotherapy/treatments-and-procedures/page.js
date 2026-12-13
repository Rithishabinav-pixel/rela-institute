import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Treatments and Procedures - Rela Hospital",
  description: "Management and Treatment of",
  alternates: { canonical: `${SITE_URL}/department/psychiatry-and-psychotherapy/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
