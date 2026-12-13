import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Academics | Post Doctoral Fellowships - Rela Hospital",
  description: "Post-Doctoral Clinical Fellowships in Hepatobiliary Surgery & Liver Transplantation",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/academics` },
}

export default function page() {
  return (
    <Client/>
  )
}
