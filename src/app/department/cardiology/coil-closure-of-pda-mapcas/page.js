import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Coil Closure Of PDA/Mapcas - Rela Hospital",
  description: "Patent Ductus Arteriosus or PDA is a medical condition in which ductus arteriosus or ductus botalli, a blood vessel connecting pulmonary artery to the",
  alternates: { canonical: `${SITE_URL}/department/cardiology/coil-closure-of-pda-mapcas` },
}

export default function page() {
  return (
    <Client/>
  )
}
