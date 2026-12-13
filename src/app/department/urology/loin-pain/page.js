import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Loin Pain - Rela Hospital",
  description: "Loin pain is a common reason why patients come to a urologist.",
  alternates: { canonical: `${SITE_URL}/department/urology/loin-pain` },
}

export default function page() {
  return (
    <Client/>
  )
}
