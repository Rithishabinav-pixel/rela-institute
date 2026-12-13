import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Swelling or Pain in Scrotum - Rela Hospital",
  description: "Swelling or pain in the scrotum is one of the common reasons why patients see an urologist. Many times, it may coexist",
  alternates: { canonical: `${SITE_URL}/department/urology/swelling-or-pain-in-scrotum` },
}

export default function page() {
  return (
    <Client/>
  )
}
