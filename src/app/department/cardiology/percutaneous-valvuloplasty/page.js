import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Percutaneous Valvuloplasty - Rela Hospital",
  description: "Learn about percutaneous valvuloplasty at Rela Hospital, a catheter-based balloon procedure used to open narrowed mitral, aortic or pulmonic heart valves in patients at high risk of surgical complications.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/percutaneous-valvuloplasty` },
}

export default function page() {
  return (
    <Client/>
  )
}
