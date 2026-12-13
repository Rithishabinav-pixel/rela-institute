import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatocellular Carcinoma: Causes, Symptoms, and Treatment",
  description: "Learn about Hepatocellular Carcinoma (liver cancer), its causes, symptoms, diagnosis, treatment options, and prevention tips.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/primary-hcc-hepatocellular-carcinoma` },
}

export default function page() {
  return (
    <Client/>
  )
}
