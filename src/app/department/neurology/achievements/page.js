import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Achievements - Rela Hospital",
  description: "The Department of Neurology has emergency stroke services catering to the neighbourhood hospitals. Many patients have benefitted with the comprehensive stroke",
  alternates: { canonical: `${SITE_URL}/department/neurology/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
