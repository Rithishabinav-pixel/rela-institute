import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Painless Labour and Delivery - Rela Hospital",
  description: "This focuses on minimising the discomfort associated with childbirth. It involves various techniques and medical interventions to manage pain effectively.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/painless-labour-and-delivery` },
}

export default function page() {
  return (
    <Client/>
  )
}
