import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Kidney Stones - Rela Hospital",
  description: "Kidney stones in the urinary tract are common, between 8-15% of people will get a kidney stone in their lifetime. They can occur at any point along the",
  alternates: { canonical: `${SITE_URL}/department/urology/kidney-stones` },
}

export default function page() {
  return (
    <Client/>
  )
}
