import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Department of Clinical Nutrition - Rela Hospital",
  description: "The Department of Clinical Nutrition at Rela Hospital provides comprehensive, disease-specific and personalized dietary care across diabetes, cardiac, renal, gastrointestinal, liver, pediatric, fertility and bone health nutrition.",
  alternates: { canonical: `${SITE_URL}/department/department-of-clinical-nutrition` },
}

export default function page() {
  return (
    <Client/>
  )
}
