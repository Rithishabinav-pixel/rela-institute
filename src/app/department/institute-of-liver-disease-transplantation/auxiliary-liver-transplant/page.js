import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Auxiliary Liver Transplantation - Rela Hospital",
  description: "Learn about Auxiliary Partial Orthotopic Liver Transplantation (A-OLTX), its process, recovery phase, prognosis, possible complications, and self-care at home, at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/auxiliary-liver-transplant` },
}

export default function page() {
  return (
    <Client/>
  )
}
