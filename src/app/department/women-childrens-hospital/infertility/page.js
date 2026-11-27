import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infertility - Rela Hospital",
  description: "Learn about fertility management and infertility treatment at Rela Institute's Women & Children's Hospital, including ovulation induction, IUI, IVF, ICSI and cryopreservation.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/infertility` },
}

export default function page() {
  return (
    <Client/>
  )
}
