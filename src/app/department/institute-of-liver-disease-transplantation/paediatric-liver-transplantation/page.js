import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Liver Disease & Transplantation - Rela Hospital",
  description: "Learn about paediatric liver transplantation at Rela Hospital, South Asia's largest programme, covering why children need a transplant, donor options, the surgical process and recovery.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/paediatric-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
