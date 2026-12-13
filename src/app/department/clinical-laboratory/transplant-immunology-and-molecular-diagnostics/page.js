import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Transplant Immunology and Molecular Diagnostics - Rela Hospital",
  description: "We have state of the art Flow cytometry equipped with 3 lasers. We have a large panel of antibodies for leukaemia and MRD studies.",
  alternates: { canonical: `${SITE_URL}/department/clinical-laboratory/transplant-immunology-and-molecular-diagnostics` },
}

export default function page() {
  return (
    <Client/>
  )
}
