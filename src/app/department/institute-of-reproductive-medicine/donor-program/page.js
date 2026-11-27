import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Donor Program - Rela Hospital",
  description: "Learn about the donor program at Rela Hospital's Institute of Reproductive Medicine, covering donor oocytes and donor sperm for IVF and ICSI, egg donation eligibility, and the egg donation process.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/donor-program` },
}

export default function page() {
  return (
    <Client/>
  )
}
