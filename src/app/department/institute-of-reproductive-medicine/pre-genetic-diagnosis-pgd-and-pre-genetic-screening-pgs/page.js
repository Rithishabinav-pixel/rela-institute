import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Pre-Genetic Diagnosis (PGD) And Pre-Genetic Screening (PGS) - Rela Hospital",
  description: "PGD is a technique of taking biopsy from embryo and send to a lab to identify inherited disorders in the embryo before transfer.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/pre-genetic-diagnosis-pgd-and-pre-genetic-screening-pgs` },
}

export default function page() {
  return (
    <Client/>
  )
}
