import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Byssinosis: Causes, Symptoms and Diagnosis - Rela Hospital",
  description: "Learn about Byssinosis, an occupational lung disease affecting textile workers, including its symptoms, causes, risk factors, diagnosis, treatment, prevention and who to consult.",
  alternates: { canonical: `${SITE_URL}/department/pulmonary-medicine/byssinosis-causes-symptoms-and-diagnosis` },
}

export default function page() {
  return (
    <Client/>
  )
}
