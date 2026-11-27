import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatic Encephalopathy - Rela Hospital",
  description: "Learn about hepatic encephalopathy, a decline in brain function caused by chronic liver disease, including its symptom grades, causes, types, diagnosis, treatment and prevention.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatic-encephalopathy` },
}

export default function page() {
  return (
    <Client/>
  )
}
