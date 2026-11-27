import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Balloon Pulmonary/Aortic Valvuloplasty - Rela Hospital",
  description: "Learn about Balloon Pulmonary and Aortic Valvuloplasty at Rela Hospital, a catheter-based procedure that stretches a narrowed pulmonary or aortic valve using an inflatable balloon to restore normal blood flow.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/balloon-pulmonary-aortic-valvuloplasty` },
}

export default function page() {
  return (
    <Client/>
  )
}
