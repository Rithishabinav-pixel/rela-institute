import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Dental Surgery Achievements - Rela Hospital",
  description: "Key achievements of the Dental Surgery department at Dr. Rela Institute, including specialized management of medically compromised patients and intensive care for dental emergencies.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
