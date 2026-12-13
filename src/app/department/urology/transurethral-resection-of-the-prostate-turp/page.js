import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Transurethral Resection of the Prostate (TURP) Procedure in Chennai | Rela Hospital",
  description: "Finding for the best cure for urine diseases under latest biopsy procedures in Chennai, Dr. Rela Institute provides treatment for the patients suffering with urine problems using latest procedures like transurethral resection of the prostate (TURP).",
  alternates: { canonical: `${SITE_URL}/department/urology/transurethral-resection-of-the-prostate-turp` },
}

export default function page() {
  return (
    <Client/>
  )
}
