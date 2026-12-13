import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Haematology & Coagulation - Rela Hospital",
  description: "We have high throughput fully automated 5-part Haematology analyser, ESR analyser and urine analyser. We have automated HPLC analyser for thalassemia and",
  alternates: { canonical: `${SITE_URL}/department/clinical-laboratory/haematology-coagulation` },
}

export default function page() {
  return (
    <Client/>
  )
}
