import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Emergency Medicine Infrastructure & Technology - Rela Hospital",
  description: "Learn about the infrastructure and technology at the Department of Emergency Medicine at Rela Hospital, including triage, trauma team, ambulance fleet, and emergency facilities.",
  alternates: { canonical: `${SITE_URL}/department/emergency-medicine/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
