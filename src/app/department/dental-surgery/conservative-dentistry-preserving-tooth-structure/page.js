import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Conservative Dentistry – Preserving Tooth Structure - Rela Hospital",
  description: "Conservative dentistry at Rela Hospital treats dental cavities and other tooth structure loss problems using new-age, tooth-coloured filling materials such as Composite, GIC and RMGIC.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/conservative-dentistry-preserving-tooth-structure` },
}

export default function page() {
  return (
    <Client/>
  )
}
