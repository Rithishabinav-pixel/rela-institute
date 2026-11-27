import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Holmium Laser Enucleation Of The Prostate - Rela Hospital",
  description: "Learn how Holmium Laser Enucleation of the Prostate (HoLEP) / Thulium Enucleation of Prostate (ThulEP) works as a minimally invasive alternative to TURP, who it suits, and its advantages and disadvantages.",
  alternates: { canonical: `${SITE_URL}/department/urology/holmium-laser-enucleation-of-the-prostate` },
}

export default function page() {
  return (
    <Client/>
  )
}
