import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "We, at Rela Hospital, offer a number of different Radiology & Imaging services as part of our treatments and procedures. Hepato-biliary Radiology Services",
  alternates: { canonical: `${SITE_URL}/department/interventional-radiology-and-imaging-services/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
