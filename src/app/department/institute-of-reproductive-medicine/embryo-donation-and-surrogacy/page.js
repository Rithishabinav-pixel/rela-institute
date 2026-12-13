import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Embryo Donation And Surrogacy - Rela Hospital",
  description: "It is natural for all couples to have a child of their own but in a very few instances, fertilization attempts may not yield desired results. In such",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/embryo-donation-and-surrogacy` },
}

export default function page() {
  return (
    <Client/>
  )
}
