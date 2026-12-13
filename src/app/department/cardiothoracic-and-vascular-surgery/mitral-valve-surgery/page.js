import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Mitral Valve Surgery - Rela Hospital",
  description: "Mitral valve repair is a surgical procedure performed to address issues with the mitral valve, a valve located between the left atrium and left ventricle of",
  alternates: { canonical: `${SITE_URL}/department/cardiothoracic-and-vascular-surgery/mitral-valve-surgery` },
}

export default function page() {
  return (
    <Client/>
  )
}
