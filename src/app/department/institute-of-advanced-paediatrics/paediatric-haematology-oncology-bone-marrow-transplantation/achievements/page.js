import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Haematology, Oncology & BMT Achievements - Rela Hospital",
  description: "Achievements of the Paediatric Haematology, Oncology & Bone Marrow Transplantation team at the Institute of Advanced Paediatrics, Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
