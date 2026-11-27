import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "LPA/PDA/Coarctation of Aorta – Balloon Dilation and Stenting - Rela Hospital",
  description: "Learn about LPA/PDA/Coarctation of Aorta balloon dilation and stenting at Rela Hospital, a catheter-based procedure that widens a narrowed aorta or closes a patent ductus arteriosus, often with the aid of a stent.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/lpa-pda-coarctation-of-aorta-balloon-dilation-and-stenting` },
}

export default function page() {
  return (
    <Client/>
  )
}
