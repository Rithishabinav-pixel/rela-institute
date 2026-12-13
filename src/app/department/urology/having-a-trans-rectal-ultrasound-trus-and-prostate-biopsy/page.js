import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Trans Rectal Ultrasound (TRUS) Procedure in Chennai | Rela Hospital",
  description: "Finding for the best cure for urine diseases under prostate biopsy procedures in Chennai, Dr. Rela Institute provides treatment for the patients suffering with urine problems using latest procedures like trans-rectal ultrasound (TRUS).",
  alternates: { canonical: `${SITE_URL}/department/urology/having-a-trans-rectal-ultrasound-trus-and-prostate-biopsy` },
}

export default function page() {
  return (
    <Client/>
  )
}
