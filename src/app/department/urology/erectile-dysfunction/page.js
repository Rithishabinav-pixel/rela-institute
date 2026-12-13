import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Erectile Dysfunction | Urology | Rela Hospital",
  description: "A man needs hormones, blood supply, nerves and a desire if he is to achieve an erection. If one or more of these mechanisms fail then the erection will also fail",
  alternates: { canonical: `${SITE_URL}/department/urology/erectile-dysfunction` },
}

export default function page() {
  return (
    <Client/>
  )
}
