import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Bursitis: Types, Treatment & Prevention - Rela Hospital",
  description: "Understand bursitis, the inflammation of the fluid-filled bursae that cushion joints, including its causes, risk factors, types, symptoms, diagnosis, treatment and prevention.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-orthopaedics/bursitis-types-treatment-prevention` },
}

export default function page() {
  return (
    <Client/>
  )
}
