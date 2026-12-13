import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "ECMO Machine | Institute Of Cardiac Sciences | Rela Institute",
  description: "Extracorporeal membrane oxygenation (ECMO) is a life support machine. The ECMO machine replaces the function of the heart and lungs | ECMO Procedure in Covid\" property=\"og:description",
  alternates: { canonical: `${SITE_URL}/department/heart-and-lung-transplantation/ecmo` },
}

export default function page() {
  return (
    <Client/>
  )
}
