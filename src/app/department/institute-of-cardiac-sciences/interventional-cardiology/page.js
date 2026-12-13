import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Interventional Cardiology - Rela Hospital",
  description: "Primary Angioplasty also known Percutaneous Coronary Intervention is a life-saving procedure which is usually done in the cases of acute myocardial infarction",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/interventional-cardiology` },
}

export default function page() {
  return (
    <Client/>
  )
}
