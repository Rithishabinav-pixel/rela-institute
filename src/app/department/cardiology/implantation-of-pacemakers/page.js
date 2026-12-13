import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Implantation of Pacemakers - Rela Hospital",
  description: "Pacemaker is a small electronic device that is placed in the chest for regulating slow electric problems in the heartbeat. Comprised of three parts – a pulse",
  alternates: { canonical: `${SITE_URL}/department/cardiology/implantation-of-pacemakers` },
}

export default function page() {
  return (
    <Client/>
  )
}
