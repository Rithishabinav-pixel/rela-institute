import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Donor Program - Rela Hospital",
  description: "IVF with donor eggs is procedure of collection of eggs from other women instead of collecting from female partner of infertile couple and these eggs will be",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/donor-program` },
}

export default function page() {
  return (
    <Client/>
  )
}
