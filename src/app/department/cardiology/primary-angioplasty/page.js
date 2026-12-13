import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Primary Angioplasty - Rela Hospital",
  description: "Primary Angioplasty also known Percutaneous Coronary Intervention is a life-saving procedure which is usually done in the cases of acute myocardial infarction",
  alternates: { canonical: `${SITE_URL}/department/cardiology/primary-angioplasty` },
}

export default function page() {
  return (
    <Client/>
  )
}
