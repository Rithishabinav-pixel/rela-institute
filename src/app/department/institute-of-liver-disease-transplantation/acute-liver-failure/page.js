import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Acute Liver Failure - Rela Hospital",
  description: "Learn about Acute Liver Failure at Rela Hospital, including its causes, signs and symptoms, complications, prevention, diagnosis and treatment, including liver transplantation.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/acute-liver-failure` },
}

export default function page() {
  return (
    <Client/>
  )
}
