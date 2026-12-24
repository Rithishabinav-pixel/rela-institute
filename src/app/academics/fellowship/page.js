import React from 'react'
import Client from './client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Fellowship Programmes | Rela Hospital Academics",
  description: "Explore Rela Hospital's Post-Doctoral Fellowship, DNB, DrNB and FNB programmes, offered with BIHER, NBEMS, LTSI, ISCCM and SEMI, plus individual fellowship brochures and eligibility details.",
  alternates: { canonical: `${SITE_URL}/academics/fellowship` },
}

export default function page() {
  return (
    <Client/>
  )
}
