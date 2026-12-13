import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urine leakage on coughing or sneezing in females - Rela Hospital",
  description: "It is the complaint of involuntary leakage of urine during coughing or sneezing or any other strain like lifting weight. Stress incontinence is usually the",
  alternates: { canonical: `${SITE_URL}/department/urology/urine-leakage-on-coughing-or-sneezing-in-females` },
}

export default function page() {
  return (
    <Client/>
  )
}
