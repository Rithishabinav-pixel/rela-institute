import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Anterior Cruciate Ligament (ACL) Reconstruction Surgery - Rela Hospital",
  description: "Learn about ACL surgery, including its types (autograft and allograft), the surgical procedure, risks, recovery, and when to consult a doctor for an anterior cruciate ligament injury.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-orthopaedics/what-is-acl-surgery` },
}

export default function page() {
  return (
    <Client/>
  )
}
