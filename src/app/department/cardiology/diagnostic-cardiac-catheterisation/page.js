import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Diagnostic Cardiac Catheterisation - Rela Hospital",
  description: "Cardiac Catheterisation is a diagnostic procedure to treat various cardiovascular conditions. Under this procedure a long, thin catheter gets inserted into",
  alternates: { canonical: `${SITE_URL}/department/cardiology/diagnostic-cardiac-catheterisation` },
}

export default function page() {
  return (
    <Client/>
  )
}
