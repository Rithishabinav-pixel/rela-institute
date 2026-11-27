import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Implantation of IVC Filters - Rela Hospital",
  description: "Learn about IVC filter implantation at Rela Hospital, a catheter-based procedure that places a filter in the inferior vena cava to trap blood clots and prevent life-threatening pulmonary embolism.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/implantation-of-ivc-filters` },
}

export default function page() {
  return (
    <Client/>
  )
}
