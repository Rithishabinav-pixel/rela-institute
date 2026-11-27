import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Embryo Donation And Surrogacy - Rela Hospital",
  description: "Learn about embryo donation and gestational surrogacy for Indian citizens at Rela Hospital, including eligibility criteria, the ICMR-regulated surrogacy process, and the legal framework governing the Institute of Reproductive Medicine.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/embryo-donation-and-surrogacy` },
}

export default function page() {
  return (
    <Client/>
  )
}
