import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Geriatric Dentistry - Rela Hospital",
  description: "Learn about geriatric dentistry at Rela Hospital, specialised dental care for older and senior citizens delivered with extra care, caution and a multi-disciplinary approach.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/geriatric-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
