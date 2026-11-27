import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urine Leakage On Coughing Or Sneezing In Females - Rela Hospital",
  description: "Learn about stress urinary incontinence in women, caused by weakened pelvic floor muscles and the urethral sphincter, including required tests and treatment options such as pelvic floor exercises, mid urethral tapes, colposuspension and the artificial urinary sphincter.",
  alternates: { canonical: `${SITE_URL}/department/urology/urine-leakage-on-coughing-or-sneezing-in-females` },
}

export default function page() {
  return (
    <Client/>
  )
}
