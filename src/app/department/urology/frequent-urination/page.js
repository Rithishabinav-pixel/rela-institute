import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Frequent Urination - Rela Hospital",
  description: "Understand the possible causes of frequent urination (frequency and nocturia), the tests urologists use to investigate it, and the general and specific treatment options available.",
  alternates: { canonical: `${SITE_URL}/department/urology/frequent-urination` },
}

export default function page() {
  return (
    <Client/>
  )
}
