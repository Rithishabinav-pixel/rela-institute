import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urethral Stricture - Rela Hospital",
  description: "A urethral stricture is scarring in or around the urethra (urine pipe draining urine out from the bladder) that narrows or blocks the passageway through which",
  alternates: { canonical: `${SITE_URL}/department/urology/urethral-stricture` },
}

export default function page() {
  return (
    <Client/>
  )
}
