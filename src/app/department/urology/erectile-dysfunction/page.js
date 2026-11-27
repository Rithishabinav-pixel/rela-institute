import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Erectile Dysfunction - Rela Hospital",
  description: "Learn about erectile dysfunction, how erections happen, its hormonal, neurological, vascular and psychological causes, investigations, and treatments including medications, injections, vacuum devices and penile implants.",
  alternates: { canonical: `${SITE_URL}/department/urology/erectile-dysfunction` },
}

export default function page() {
  return (
    <Client/>
  )
}
