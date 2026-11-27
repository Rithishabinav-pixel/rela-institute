import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Management of Chronic Liver Disease - Rela Hospital",
  description: "Learn how chronic liver disease is diagnosed and managed at Rela Hospital, including lifestyle changes, medications, treatment of complications and liver transplant.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/management-of-chronic-liver-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
