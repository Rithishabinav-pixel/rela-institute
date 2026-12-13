import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Byssinosis: Causes, Symptoms and Diagnosis - Rela Hospital",
  description: "Byssinosis, also known as brown lung disease or textile worker's lung, is an occupational lung disease caused by long-term exposure to certain dust particles",
  alternates: { canonical: `${SITE_URL}/department/pulmonary-medicine/byssinosis-causes-symptoms-and-diagnosis` },
}

export default function page() {
  return (
    <Client/>
  )
}
