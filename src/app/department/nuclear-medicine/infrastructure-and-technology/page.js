import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Nuclear Medicine Infrastructure & Technology - Rela Hospital",
  description: "Learn about the infrastructure, imaging equipment and radiation safety facilities that support the Nuclear Medicine & Theranostics department at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/nuclear-medicine/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
