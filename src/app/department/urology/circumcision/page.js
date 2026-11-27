import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Circumcision - Rela Hospital",
  description: "Learn about circumcision surgery, its benefits, risks and complications, and what to expect before, during and after the operation.",
  alternates: { canonical: `${SITE_URL}/department/urology/circumcision` },
}

export default function page() {
  return (
    <Client/>
  )
}
