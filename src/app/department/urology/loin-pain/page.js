import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Loin Pain - Rela Hospital",
  description: "Explore the urinary tract and other causes of loin pain, how urologists test for and diagnose it including UTI and kidney stones, and answers to common questions about loin pain.",
  alternates: { canonical: `${SITE_URL}/department/urology/loin-pain` },
}

export default function page() {
  return (
    <Client/>
  )
}
