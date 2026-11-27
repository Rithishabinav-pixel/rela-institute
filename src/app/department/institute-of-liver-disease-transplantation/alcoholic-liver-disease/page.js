import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Alcoholic Liver Disease - Rela Hospital",
  description: "Learn about Alcoholic Liver Disease (ALD), its three stages (fatty liver, alcoholic hepatitis and cirrhosis), symptoms, risk factors, complications, diagnosis, treatment and prevention at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/alcoholic-liver-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
