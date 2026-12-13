import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Implantation of Automatic Cardiac Defibrillators - Rela Hospital",
  description: "Automatic Cardiac Defibrillators are a boon to patients with a known ventricular tachycarida or fibrillation. The Cardiac Defibrillator plays a crucial role",
  alternates: { canonical: `${SITE_URL}/department/cardiology/implantation-of-automatic-cardiac-defibrillators` },
}

export default function page() {
  return (
    <Client/>
  )
}
