import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Male Infertility Services - Rela Hospital",
  description: "Learn about male infertility services at Rela Institute, including Andrology, Testicular Sperm Aspiration (TESA), Percutaneous Epididymal Sperm Aspiration (PESA), and Computer Assisted Semen Analysis (CASA).",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/male-infertility-services` },
}

export default function page() {
  return (
    <Client/>
  )
}
