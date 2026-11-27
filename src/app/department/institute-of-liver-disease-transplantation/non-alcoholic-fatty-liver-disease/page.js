import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Non-Alcoholic Fatty Liver Disease - Rela Hospital",
  description: "Learn about non-alcoholic fatty liver disease (NAFLD/MASLD), including its causes, risk factors, complications, diagnosis and treatment options at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/non-alcoholic-fatty-liver-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
