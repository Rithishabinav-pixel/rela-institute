import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Disease & Liver Damage Treatment Hospital in India",
  description: "Dr. Rela Institute of Liver Hospital in India is specializd in treating all kinds of Liver disease. Get best treatment for NAFLD, ALD, and viral hepatitis.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-diseases` },
}

export default function page() {
  return (
    <Client/>
  )
}
