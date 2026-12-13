import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Blood in Urine - Rela Hospital",
  description: "Patients can present to an urologist because they have noticed blood in the urine(visible haematuria), or after being referred by another doctor because urine",
  alternates: { canonical: `${SITE_URL}/department/urology/blood-in-urine` },
}

export default function page() {
  return (
    <Client/>
  )
}
