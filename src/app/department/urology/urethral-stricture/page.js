import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urethral Stricture - Rela Hospital",
  description: "Understand urethral stricture, scarring that narrows the urine pipe, including its causes, symptoms, diagnostic tests, and treatment options ranging from urethral dilatation and internal urethrotomy to anastomotic and augmentation urethroplasty.",
  alternates: { canonical: `${SITE_URL}/department/urology/urethral-stricture` },
}

export default function page() {
  return (
    <Client/>
  )
}
