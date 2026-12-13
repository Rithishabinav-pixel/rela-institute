import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Metastatic Liver Cancer Treatment: (Stage 4 Liver Cancer)",
  description: "Liver metastasis is the stage 4 liver cancer. Know the end stage liver cancer symptoms and treatment options with us",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-metastasis` },
}

export default function page() {
  return (
    <Client/>
  )
}
