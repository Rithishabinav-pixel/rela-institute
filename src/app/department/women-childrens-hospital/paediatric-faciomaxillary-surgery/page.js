import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Faciomaxillary Surgery - Rela Hospital",
  description: "The Cleft & Craniofacial Centre is located on the 3rd and 4th floor of the administrative building. It's a comprehensive facility for taking care of",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/paediatric-faciomaxillary-surgery` },
}

export default function page() {
  return (
    <Client/>
  )
}
