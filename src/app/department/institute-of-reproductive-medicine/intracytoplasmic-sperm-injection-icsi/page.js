import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Intracytoplasmic Sperm Injection (ICSI) - Rela Hospital",
  description: "Learn about Intracytoplasmic Sperm Injection (ICSI), an advanced fertility procedure where a single sperm is injected into an egg, including who needs it, success rates, and PICSI.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/intracytoplasmic-sperm-injection-icsi` },
}

export default function page() {
  return (
    <Client/>
  )
}
