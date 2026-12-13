import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urinary Incontinence - Rela Hospital",
  description: "Urinary incontinence is the unintentional passing of urine.",
  alternates: { canonical: `${SITE_URL}/department/urology/urinary-incontinence` },
}

export default function page() {
  return (
    <Client/>
  )
}
