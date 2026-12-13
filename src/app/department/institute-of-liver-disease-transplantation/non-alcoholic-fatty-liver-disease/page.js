import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Non-alcoholic Fatty Liver Disease: Causes, Symptoms, Risks, and Treatment",
  description: "Learn about fatty liver disease (MASLD), its causes, symptoms, risks, diagnosis, and treatment options for better liver health.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/non-alcoholic-fatty-liver-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
