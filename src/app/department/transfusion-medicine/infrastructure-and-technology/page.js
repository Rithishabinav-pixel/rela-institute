import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Transfusion Medicine Infrastructure & Technology - Rela Hospital",
  description: "Explore the blood collection, apheresis and immunohaematology technology used by the Department of Transfusion Medicine at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/transfusion-medicine/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
