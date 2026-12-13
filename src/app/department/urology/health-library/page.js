import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urology Health Library in Chennai | Best Urology & Andrology Hospital in India",
  description: "Urology health library in Chennai provides diagnosis and treatment of anterior and complex urethral strictures for all kinds of urologic disease treatment in India.",
  alternates: { canonical: `${SITE_URL}/department/urology/health-library` },
}

export default function page() {
  return (
    <Client/>
  )
}
