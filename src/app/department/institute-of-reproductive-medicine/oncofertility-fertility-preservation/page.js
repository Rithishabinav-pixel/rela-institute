import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "OncoFertility & Fertility Preservation - Rela Hospital",
  description: "Getting diagnosed with cancer at a younger age should never serve as a deterrent for becoming a parent and making a dream into reality. Oncofertility and",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/oncofertility-fertility-preservation` },
}

export default function page() {
  return (
    <Client/>
  )
}
