import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Cirrhosis - Rela Hospital",
  description: "Learn about liver cirrhosis, including its signs and symptoms, causes, types, complications, prevention, diagnosis and treatment options at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-cirrhosis` },
}

export default function page() {
  return (
    <Client/>
  )
}
