import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Vascular Surgery: Treatments and Procedures - Rela Hospital",
  description: "Learn about the conditions treated by vascular surgery, and the non-surgical and surgical treatments and procedures offered at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/vascular-surgery/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
