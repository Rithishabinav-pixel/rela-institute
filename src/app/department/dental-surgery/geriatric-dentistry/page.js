import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Geriatric Dentistry in Chennai | Dr. Rela Hospital, India.",
  description: "For Geriatric Dentistry Treatment in Chennai, one can rely on Dr. Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/geriatric-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
