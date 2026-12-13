import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "High Risk Pregnancy - Rela Hospital",
  description: "This involves increased potential complications for the health of the mother, baby or both. Factors contributing to high risk include maternal age, multiple",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/high-risk-pregnancy` },
}

export default function page() {
  return (
    <Client/>
  )
}
