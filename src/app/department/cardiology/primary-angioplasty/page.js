import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Primary Angioplasty - Rela Hospital",
  description: "Primary angioplasty at Rela Hospital is a life-saving, round-the-clock procedure that restores blood flow in blocked coronary arteries during a heart attack, with a door-to-balloon time of 30-60 minutes.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/primary-angioplasty` },
}

export default function page() {
  return (
    <Client/>
  )
}
