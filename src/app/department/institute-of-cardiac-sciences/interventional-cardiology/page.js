import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Interventional Cardiology - Rela Hospital",
  description: "Learn about interventional cardiology procedures at Rela Hospital, including primary angioplasty, coronary angiography, TAVR, pacemaker and defibrillator implantation, and IVC filter placement.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/interventional-cardiology` },
}

export default function page() {
  return (
    <Client/>
  )
}
