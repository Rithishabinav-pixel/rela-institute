import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ureteric Stones - Rela Hospital",
  description: "Learn about ureteric stones, the renal colic pain they cause, how they are diagnosed with scans and tests, and the surgical options used to treat them.",
  alternates: { canonical: `${SITE_URL}/department/urology/ureteric-stones` },
}

export default function page() {
  return (
    <Client/>
  )
}
