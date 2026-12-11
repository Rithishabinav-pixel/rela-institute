import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Cardiology Treatments & Procedures - Rela Hospital",
  description: "Explore treatments and procedures offered by the Cardiology department at Rela Hospital, including coronary angioplasty, valve interventions, pacemaker and defibrillator implantation and paediatric cardiac procedures.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/treatment-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
