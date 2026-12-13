import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Best Liver Tumor Treatment Surgery in India (Tumor Removal)",
  description: "Get expert insights on liver tumors, types, symptoms, diagnosis, and advanced treatments from Chennai’s top liver cancer hospital, RILDT.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-tumours` },
}

export default function page() {
  return (
    <Client/>
  )
}
