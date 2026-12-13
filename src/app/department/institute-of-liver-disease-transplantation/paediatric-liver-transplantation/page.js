import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Liver Transplant at Rela Hospital: Care, Process & Recovery",
  description: "Paediatric liver transplant at Rela Hospital: causes, donor options, surgery process, recovery, and long-term child care.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/paediatric-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
