import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Mitral Valve Surgery - Rela Hospital",
  description: "Learn about mitral valve replacement and repair at Rela Hospital, including conditions treated, the procedure, recovery, advantages, risks, and frequently asked questions.",
  alternates: { canonical: `${SITE_URL}/department/cardiothoracic-and-vascular-surgery/mitral-valve-surgery` },
}

export default function page() {
  return (
    <Client/>
  )
}
