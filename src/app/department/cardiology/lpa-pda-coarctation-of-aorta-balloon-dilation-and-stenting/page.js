import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "LPA/PDA/Coarctation of Aorta: Balloon Dilation and Stenting - Rela Hospital",
  description: "Patent Ductus Arteriosus or PDA is a medical condition in which ductus arteriosus or ductus botalli, a blood vessel connecting pulmonary artery to the",
  alternates: { canonical: `${SITE_URL}/department/cardiology/lpa-pda-coarctation-of-aorta-balloon-dilation-and-stenting` },
}

export default function page() {
  return (
    <Client/>
  )
}
