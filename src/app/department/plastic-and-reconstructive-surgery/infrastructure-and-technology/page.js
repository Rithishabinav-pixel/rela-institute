import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "Rela’s Department of Plastic and Reconstructive Surgery is able to maintain best practice healthcare and patient care outcomes by implementing the latest",
  alternates: { canonical: `${SITE_URL}/department/plastic-and-reconstructive-surgery/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
