import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Metastasis - Rela Hospital",
  description: "Learn about liver metastasis (secondary liver cancer), including how it spreads from other organs, its causes, symptoms, diagnosis, treatment options and life expectancy.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-metastasis` },
}

export default function page() {
  return (
    <Client/>
  )
}
