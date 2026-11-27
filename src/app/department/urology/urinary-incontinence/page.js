import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urinary Incontinence - Rela Hospital",
  description: "Learn about urinary incontinence, the unintentional passing of urine, including its types such as stress, urge and overflow incontinence, and how it is diagnosed.",
  alternates: { canonical: `${SITE_URL}/department/urology/urinary-incontinence` },
}

export default function page() {
  return (
    <Client/>
  )
}
