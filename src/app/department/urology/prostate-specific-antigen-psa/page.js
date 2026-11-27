import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Prostate Specific Antigen (PSA) - Rela Hospital",
  description: "Learn about PSA (Prostate Specific Antigen), what raised levels mean, the tests used to investigate prostate cancer, and treatment options available after diagnosis.",
  alternates: { canonical: `${SITE_URL}/department/urology/prostate-specific-antigen-psa` },
}

export default function page() {
  return (
    <Client/>
  )
}
