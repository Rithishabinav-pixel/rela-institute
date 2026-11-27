import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Swelling Or Pain In Scrotum - Rela Hospital",
  description: "Learn about the causes of painless and painful scrotal swelling, including hydrocele, hernia, varicocele and testicular torsion, their investigations and treatment.",
  alternates: { canonical: `${SITE_URL}/department/urology/swelling-or-pain-in-scrotum` },
}

export default function page() {
  return (
    <Client/>
  )
}
