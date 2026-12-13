import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Holmium Laser Enucleation of the Prostate - Rela Hospital",
  description: "HolEP/ThulEP is a modern alternative to the standard Transurethral Resection of the Prostate (TURP) procedure for bladder outflow obstruction due to prostate",
  alternates: { canonical: `${SITE_URL}/department/urology/holmium-laser-enucleation-of-the-prostate` },
}

export default function page() {
  return (
    <Client/>
  )
}
