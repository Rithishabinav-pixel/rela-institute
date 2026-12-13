import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Management Guidelines For Acute Liver Failure Rela Hospital",
  description: "Learn how acute liver failure is diagnosed and treated, including urgent care, complications, transplantation, and emerging future therapies.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/management-of-acute-liver-failure` },
}

export default function page() {
  return (
    <Client/>
  )
}
