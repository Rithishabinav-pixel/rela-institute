import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Having A Trans-Rectal Ultrasound (TRUS) And Prostate Biopsy - Rela Hospital",
  description: "Learn about having a trans-rectal ultrasound (TRUS) and prostate biopsy, including why it is done, the risks involved, how to prepare and what to expect during and after the procedure.",
  alternates: { canonical: `${SITE_URL}/department/urology/having-a-trans-rectal-ultrasound-trus-and-prostate-biopsy` },
}

export default function page() {
  return (
    <Client/>
  )
}
