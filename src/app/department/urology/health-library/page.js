import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Health Library - Rela Hospital",
  description: "A health library overview of common urological diseases at Rela Hospital's Urology department, covering prostatic diseases, stone disease, urological cancers, erectile dysfunction, male infertility, urinary incontinence and urethral stricture.",
  alternates: { canonical: `${SITE_URL}/department/urology/health-library` },
}

export default function page() {
  return (
    <Client/>
  )
}
