import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Pre-Genetic Screening (PGS) - Rela Hospital",
  description: "Learn about Pre-Genetic Diagnosis (PGD) and Pre-Genetic Screening (PGS), techniques used to detect inherited disorders and chromosomal abnormalities in embryos before transfer, including who needs PGD and who needs PGS.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/pre-genetic-diagnosis-pgd-and-pre-genetic-screening-pgs` },
}

export default function page() {
  return (
    <Client/>
  )
}
