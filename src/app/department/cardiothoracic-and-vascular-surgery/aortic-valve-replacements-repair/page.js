import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Aortic Valve Replacements / Repair - Rela Hospital",
  description: "Learn about aortic valve replacement surgery at Rela Hospital, including aortic valve diseases, indications, the procedure, recovery, impact on quality of life, and frequently asked questions.",
  alternates: { canonical: `${SITE_URL}/department/cardiothoracic-and-vascular-surgery/aortic-valve-replacements-repair` },
}

export default function page() {
  return (
    <Client/>
  )
}
