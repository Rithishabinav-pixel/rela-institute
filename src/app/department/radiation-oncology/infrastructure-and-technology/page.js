import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "AT Rela's, our radiation therapy team frequently collaborates with leading manufacturers of radiation therapy equipment on research and development. As a",
  alternates: { canonical: `${SITE_URL}/department/radiation-oncology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
