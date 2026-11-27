import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Tumours - Rela Hospital",
  description: "Learn about benign and cancerous liver tumours, including hepatocellular carcinoma, cholangiocarcinoma, gallbladder carcinoma and their diagnosis and treatment at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-tumours` },
}

export default function page() {
  return (
    <Client/>
  )
}
