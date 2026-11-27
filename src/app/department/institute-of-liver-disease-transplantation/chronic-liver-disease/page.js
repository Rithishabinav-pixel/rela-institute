import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Chronic Liver Disease - Rela Hospital",
  description: "Learn about chronic liver disease at Rela Hospital, including its causes, stages, signs and symptoms, complications, risk factors, diagnosis, treatment and prevention.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/chronic-liver-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
