import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "This state of the art facility is managed by a dedicated team of paediatric haemato-oncologists, bone marrow transplant specialists, paediatric intensivists,",
  alternates: { canonical: `${SITE_URL}/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
