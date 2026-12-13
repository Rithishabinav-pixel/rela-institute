import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "Infrastructure & Technology A Comprehensive Senior Multispecialty Trauma Team Capable of Handling Complex Polytrauma Patients. 18 Bedded Emergency room",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
