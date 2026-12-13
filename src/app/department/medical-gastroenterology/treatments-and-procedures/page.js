import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Treatments and Procedures - Rela Hospital",
  description: "Our specialists at the gastroenterology department at Dr. Rela’s Institute and Medical Center have had an in-depth experience of many years when it comes to",
  alternates: { canonical: `${SITE_URL}/department/medical-gastroenterology/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
