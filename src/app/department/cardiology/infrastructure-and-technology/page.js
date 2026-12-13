import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "Besides high-end surgical techniques, the department also offers a wide range of diagnostic procedures in order to decide upon the further course of treatment.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
