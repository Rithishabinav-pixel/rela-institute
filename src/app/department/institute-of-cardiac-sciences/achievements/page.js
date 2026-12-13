import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Achievements - Rela Hospital",
  description: "Cardiovascular Thoracic:",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
