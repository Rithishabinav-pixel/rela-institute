import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "HPB Surgery & Liver Transplantation Infrastructure & Technology - Rela Hospital",
  description: "Explore the infrastructure and technology used by the HPB Surgery & Liver Transplantation department at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/hpb-surgery-liver-transplantation/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
