import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Achievements - Rela Hospital",
  description: "Achievements Specialized team to manage patients with different medical conditions like Organ failure, Blood dyscrasias, Malignancy. Comprehensive and",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
