import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Achievements - Rela Hospital",
  description: "Achievements As a team, we have performed more than 700 BMT over the last 10 years First team in the state of Tamil Nadu to perform haploidentical BMT",
  alternates: { canonical: `${SITE_URL}/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
