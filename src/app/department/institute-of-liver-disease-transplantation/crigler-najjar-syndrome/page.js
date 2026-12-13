import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Crigler Najjar Syndrome: Symptoms, Diagnosis & Treatment",
  description: "Learn about Crigler-Najjar Syndrome, its causes, symptoms, treatment options, and expert pediatric liver care at Dr. Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/crigler-najjar-syndrome` },
}

export default function page() {
  return (
    <Client/>
  )
}
