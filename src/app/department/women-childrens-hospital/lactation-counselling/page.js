import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Lactation Counselling - Rela Hospital",
  description: "This is a supportive service provided to mothers to help them with breastfeeding and address any challenges they may encounter. Lactational counsellors -",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/lactation-counselling` },
}

export default function page() {
  return (
    <Client/>
  )
}
