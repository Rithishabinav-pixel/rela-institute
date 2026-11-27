import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Primary HCC - Hepatocellular Carcinoma - Rela Hospital",
  description: "Understand Primary HCC (Hepatocellular Carcinoma), the liver's primary cancer, including its causes, symptoms, staging, diagnosis and treatment options at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/primary-hcc-hepatocellular-carcinoma` },
}

export default function page() {
  return (
    <Client/>
  )
}
