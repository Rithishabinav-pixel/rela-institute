import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Scientific Publications - Rela Hospital",
  description: "A list of peer-reviewed scientific publications by the Institute of Liver Disease & Transplantation team at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/scientific-publications` },
}

export default function page() {
  return (
    <Client/>
  )
}
