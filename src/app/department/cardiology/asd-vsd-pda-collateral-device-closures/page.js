import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "ASD/VSD/PDA/Collateral Device Closures - Rela Hospital",
  description: "ASD/VSD/PDA/Collateral Device Closures at Rela Hospital use catheter-based device closure to correct congenital heart defects that let blood flow abnormally from the left to right side of the heart, without open-heart surgery.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/asd-vsd-pda-collateral-device-closures` },
}

export default function page() {
  return (
    <Client/>
  )
}
