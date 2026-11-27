import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Antenatal Classes - Rela Hospital",
  description: "Learn about antenatal (prenatal) classes at the Women & Children's Hospital at Rela Institute, covering labour stages, pain management, nutrition, fitness, breastfeeding, and infant care for expectant parents.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/antenatal-classes` },
}

export default function page() {
  return (
    <Client/>
  )
}
