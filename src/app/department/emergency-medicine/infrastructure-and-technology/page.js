import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "Rela’s Department of Emergency Medicine is ideally located in the Heart of the city and easily accessible by road and rail and metro services. We are at",
  alternates: { canonical: `${SITE_URL}/department/emergency-medicine/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
