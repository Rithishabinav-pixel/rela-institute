import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ophthalmology: Diseases and Conditions - Rela Hospital",
  description: "There are various states of vision and each of them require a unique corrective measure to ensure normal sight. Learn about the common diseases and conditions of the eye treated at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/ophthalmology/diseases-and-conditions` },
}

export default function page() {
  return (
    <Client/>
  )
}
