import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Research - Rela Hospital",
  description: "Learn about the clinical and basic research programs at the Institute of Liver Disease & Transplantation, Rela Hospital, including liver transplant safety, vascular resection for HPB tumors, liver regeneration, and biliary atresia.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/research` },
}

export default function page() {
  return (
    <Client/>
  )
}
