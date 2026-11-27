import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Other Indications for Liver Transplantation - Rela Hospital",
  description: "Learn about other indications for paediatric liver transplantation at Rela Hospital, including biliary atresia, hepatoblastoma, hepatocellular carcinoma and metabolic liver diseases.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/other-indications-for-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
