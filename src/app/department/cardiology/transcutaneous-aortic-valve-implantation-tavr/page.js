import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Transcutaneous Aortic Valve Implantation (TAVR) - Rela Hospital",
  description: "Transcutaneous Aortic Valve Implantation or TAVR is done when the aortic valve fails to open and is a great option for the patients at the high risk of",
  alternates: { canonical: `${SITE_URL}/department/cardiology/transcutaneous-aortic-valve-implantation-tavr` },
}

export default function page() {
  return (
    <Client/>
  )
}
