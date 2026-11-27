import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Transurethral Resection of The Prostate (TURP) - Rela Hospital",
  description: "Learn about Transurethral Resection of The Prostate (TURP), a procedure to remove the obstructing central part of an enlarged prostate, including the procedure, side effects and recovery.",
  alternates: { canonical: `${SITE_URL}/department/urology/transurethral-resection-of-the-prostate-turp` },
}

export default function page() {
  return (
    <Client/>
  )
}
