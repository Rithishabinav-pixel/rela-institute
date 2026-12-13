import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Chronic Liver Disease (Signs and Symptoms) | Rela Hospital",
  description: "Chronic liver disease guide: causes, symptoms, complications, diagnosis, treatment, prevention, and tips for liver health.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/chronic-liver-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
