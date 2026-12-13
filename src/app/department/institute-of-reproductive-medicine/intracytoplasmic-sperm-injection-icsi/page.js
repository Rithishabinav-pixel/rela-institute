import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Intracytoplasmic Sperm Injection (ICSI) - Rela Hospital",
  description: "Intracytoplasmic sperm injection known as ICSI in its short form is a procedure in which each single sperm is directly injected into the egg, for",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/intracytoplasmic-sperm-injection-icsi` },
}

export default function page() {
  return (
    <Client/>
  )
}
