import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Male Infertility Services - Rela Hospital",
  description: "Andrology deals with male reproductive health besides urological problems. The specialist in this area will perform corrective surgeries related to connective",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/male-infertility-services` },
}

export default function page() {
  return (
    <Client/>
  )
}
