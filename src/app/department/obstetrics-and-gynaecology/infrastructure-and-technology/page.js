import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "At Rela's, the infrastructural facilities are comparable to international standards, with the most scientific and futuristic technologies for the comfort and safety of the patient.",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
