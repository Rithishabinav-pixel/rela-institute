import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Coil Closure of PDA/MAPCAs - Rela Hospital",
  description: "Coil closure of PDA/MAPCAs at Rela Hospital is a catheter-based procedure to close a Patent Ductus Arteriosus or major aortopulmonary collateral arteries in children, preventing pulmonary hypertension and heart failure.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/coil-closure-of-pda-mapcas` },
}

export default function page() {
  return (
    <Client/>
  )
}
