import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Frozen Embryo Transfer - Rela Hospital",
  description: "After fertilisation, embryos are monitored and allowed to develop for 3 to 5 days, aiming for high-quality embryos. Selected embryos are transferred into the",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/frozen-embryo-transfer` },
}

export default function page() {
  return (
    <Client/>
  )
}
