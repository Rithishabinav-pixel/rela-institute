import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Preconception Counselling - Rela Hospital",
  description: "Preconception counselling sessions at Rela Hospital for expecting couples, including family and medical history review and risk assessment before pregnancy.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/preconception-counselling` },
}

export default function page() {
  return (
    <Client/>
  )
}
