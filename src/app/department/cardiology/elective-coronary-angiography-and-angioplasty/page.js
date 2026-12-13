import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Elective Coronary Angiography and Angioplasty - Rela Hospital",
  description: "An elective Coronary Angiography and Angioplasty is done to diagnose and to treat the conditions related to heart and blood vessels. It is recommended if the",
  alternates: { canonical: `${SITE_URL}/department/cardiology/elective-coronary-angiography-and-angioplasty` },
}

export default function page() {
  return (
    <Client/>
  )
}
