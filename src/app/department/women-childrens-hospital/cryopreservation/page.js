import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Cryopreservation - Rela Hospital",
  description: "Learn about egg, sperm and embryo cryopreservation at Rela Institute's Women & Children's Hospital for fertility preservation.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/cryopreservation` },
}

export default function page() {
  return (
    <Client/>
  )
}
