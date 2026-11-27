import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Implantation of Pacemakers - Rela Hospital",
  description: "Learn about pacemaker implantation at Rela Hospital, a procedure that places a small electronic device under the collarbone to regulate slow or irregular heartbeats using a lead wire guided into the heart.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/implantation-of-pacemakers` },
}

export default function page() {
  return (
    <Client/>
  )
}
