import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Implantation of Automatic Cardiac Defibrillators - Rela Hospital",
  description: "Implantation of automatic cardiac defibrillators (ICDs) at Rela Hospital helps prevent sudden cardiac arrest in high-risk patients with ventricular tachycardia or fibrillation by monitoring heart rhythm and delivering a corrective shock when needed.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/implantation-of-automatic-cardiac-defibrillators` },
}

export default function page() {
  return (
    <Client/>
  )
}
