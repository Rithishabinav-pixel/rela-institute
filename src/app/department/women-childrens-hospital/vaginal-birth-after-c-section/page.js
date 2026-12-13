import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Vaginal Birth After C Section - Rela Hospital",
  description: "VBAC is a delivery option for women who have had a previous caesarean section. Successful VBAC depends on various factors, including the reason for the",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/vaginal-birth-after-c-section` },
}

export default function page() {
  return (
    <Client/>
  )
}
