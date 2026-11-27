import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "High Risk Pregnancy - Rela Hospital",
  description: "Learn about high risk pregnancy care at Rela Institute's Women & Children's Hospital, including monitoring and multidisciplinary management of pregnancy complications.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/high-risk-pregnancy` },
}

export default function page() {
  return (
    <Client/>
  )
}
