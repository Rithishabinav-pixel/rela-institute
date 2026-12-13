import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Prostate Specific Antigen (PSA) - Rela Hospital",
  description: "PSA (Prostate Specific Antigen) is a small protein molecule which is released from the prostate gland into the bloodstream. As you get older, your prostate",
  alternates: { canonical: `${SITE_URL}/department/urology/prostate-specific-antigen-psa` },
}

export default function page() {
  return (
    <Client/>
  )
}
