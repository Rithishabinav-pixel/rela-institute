import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Cirrhosis Treatment | What is Cirrhosis of the Liver",
  description: "Comprehensive guide on liver cirrhosis: causes, symptoms, diagnosis, treatment, complications & expert care at Rela Hospital, Chennai.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-cirrhosis` },
}

export default function page() {
  return (
    <Client/>
  )
}
