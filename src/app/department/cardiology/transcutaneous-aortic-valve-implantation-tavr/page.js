import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Transcutaneous Aortic Valve Implantation (TAVR) - Rela Hospital",
  description: "Learn about Transcutaneous Aortic Valve Implantation (TAVR) at Rela Hospital, a catheter-based procedure that replaces a failing aortic valve and is a safer alternative to open-heart surgery for high-risk patients.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/transcutaneous-aortic-valve-implantation-tavr` },
}

export default function page() {
  return (
    <Client/>
  )
}
