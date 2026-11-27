import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Haematology, Oncology & BMT Infrastructure and Technology - Rela Hospital",
  description: "Infrastructure and technology supporting the Paediatric Haematology, Oncology & Bone Marrow Transplantation unit at the Institute of Advanced Paediatrics, Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
