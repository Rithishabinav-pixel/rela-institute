import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Teeth Replacement Prosthodontics in India | Dr. Rela Institute, Chennai",
  description: "At Rela Hospital, we have expert prosthodontists who can comprehensively plan teeth replacement prosthodontics.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/teeth-replacement-prosthodontics` },
}

export default function page() {
  return (
    <Client/>
  )
}
