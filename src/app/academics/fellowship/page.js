import React from 'react'
import Client from './client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Post Doctoral Fellowship in Chennai | Rela Hospital",
  description: "Apply for post doctoral fellowships at Rela Hospital, Chennai. Check available specialties, eligibility, duration and the application process.",
  alternates: { canonical: `${SITE_URL}/academics/fellowship` },
}

export default function page() {
  return (
    <Client/>
  )
}
