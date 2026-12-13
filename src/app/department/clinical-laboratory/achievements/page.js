import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Achievements - Rela Hospital",
  description: "Our Clinical Laboratory - The Pinnacle of Technology",
  alternates: { canonical: `${SITE_URL}/department/clinical-laboratory/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
