import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Lactation Counselling - Rela Hospital",
  description: "Lactation counselling services at Rela Hospital's Women & Children's Hospital, supporting mothers with breastfeeding guidance before and after delivery.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/lactation-counselling` },
}

export default function page() {
  return (
    <Client/>
  )
}
