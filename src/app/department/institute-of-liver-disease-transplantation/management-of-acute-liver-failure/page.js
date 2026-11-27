import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Management of Acute Liver Failure - Rela Hospital",
  description: "Learn how acute liver failure is diagnosed, treated and managed at Rela Hospital, including supportive care, complication management and emergency liver transplant.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/management-of-acute-liver-failure` },
}

export default function page() {
  return (
    <Client/>
  )
}
