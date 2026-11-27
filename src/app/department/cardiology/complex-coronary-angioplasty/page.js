import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Complex Coronary Angioplasty - Rela Hospital",
  description: "Learn about Complex Coronary Angioplasty with advanced imaging technology (IVUS and OCT) at Rela Hospital, which helps cardiologists assess plaque build-up and choose the right stent for patients with complex blockages.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/complex-coronary-angioplasty` },
}

export default function page() {
  return (
    <Client/>
  )
}
