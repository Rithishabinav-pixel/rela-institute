import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Nuclear Medicine Treatments & Procedures - Rela Hospital",
  description: "Explore nuclear medicine treatments and procedures at Rela Hospital, including PET/CT and SPECT/CT imaging and radionuclide theranostics for oncology, endocrine, renal, cardiac and other conditions.",
  alternates: { canonical: `${SITE_URL}/department/nuclear-medicine/treatment-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
