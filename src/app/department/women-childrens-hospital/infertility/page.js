import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infertility - Rela Hospital",
  description: "Getting pregnant can be difficult for some couples. We at Rela Institute provide complete and compassionate care for fertility management and help couples",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/infertility` },
}

export default function page() {
  return (
    <Client/>
  )
}
