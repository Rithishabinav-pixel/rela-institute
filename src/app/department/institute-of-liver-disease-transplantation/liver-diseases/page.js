import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Diseases - Rela Hospital",
  description: "Learn about the common types, causes, symptoms, risk factors, diagnosis and treatment options for liver diseases, and when liver transplantation may be needed.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-diseases` },
}

export default function page() {
  return (
    <Client/>
  )
}
