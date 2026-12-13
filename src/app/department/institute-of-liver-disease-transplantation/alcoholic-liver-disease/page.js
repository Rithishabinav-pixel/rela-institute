import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Alcoholic Liver Disease | Alcoholic Liver Cirrhosis | (ARLD)",
  description: "Learn about Alcoholic Liver Disease, its stages, symptoms, risks, treatments, and liver transplant options at Rela Institute, Chennai.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/alcoholic-liver-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
