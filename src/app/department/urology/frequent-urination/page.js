import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Frequent Urination - Rela Hospital",
  description: "Frequent urination also called frequency means having an urge to pass urine more often than usual. It can disrupt one's normal routine, interrupt the sleep",
  alternates: { canonical: `${SITE_URL}/department/urology/frequent-urination` },
}

export default function page() {
  return (
    <Client/>
  )
}
