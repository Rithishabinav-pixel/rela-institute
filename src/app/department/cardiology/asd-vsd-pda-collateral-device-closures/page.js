import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "ASD/VSD/PDA/Collateral Device Closures - Rela Hospital",
  description: "ASD/VSD/PDA/Collateral Device ClosuresAtrial Septal Defect (ASD), Ventricular Septal Defect (VSD) and Patent Ductus Arteriosus (PDS) are congenital birth",
  alternates: { canonical: `${SITE_URL}/department/cardiology/asd-vsd-pda-collateral-device-closures` },
}

export default function page() {
  return (
    <Client/>
  )
}
