import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "ECMO Machine - Rela Hospital",
  description: "Learn about Extracorporeal Membrane Oxygenation (ECMO), a life support machine that supports the heart and lungs, including its procedure details and its use in treating severe COVID-19 patients at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/heart-and-lung-transplantation/ecmo` },
}

export default function page() {
  return (
    <Client/>
  )
}
