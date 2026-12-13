import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Implantation of IVC Filters - Rela Hospital",
  description: "Inferior Vena Cava Filter of IVC filter is a medical device, implanted into the inferior vena cava a large vein that carries deoxygenated blood to prevent",
  alternates: { canonical: `${SITE_URL}/department/cardiology/implantation-of-ivc-filters` },
}

export default function page() {
  return (
    <Client/>
  )
}
