import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Circumcision Procedure: Operation & Surgery Cost in India",
  description: "Circumcision in Chennai: Learn what complications and risks associated with circumcision. Find out what circumcision costs",
  alternates: { canonical: `${SITE_URL}/department/urology/circumcision` },
}

export default function page() {
  return (
    <Client/>
  )
}
