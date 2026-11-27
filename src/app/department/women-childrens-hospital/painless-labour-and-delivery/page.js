import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Painless Labour and Delivery - Rela Hospital",
  description: "Learn about painless labour and delivery at the Women & Children's Hospital at Rela Institute, including epidural anaesthesia and other pain management techniques used during childbirth.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/painless-labour-and-delivery` },
}

export default function page() {
  return (
    <Client/>
  )
}
