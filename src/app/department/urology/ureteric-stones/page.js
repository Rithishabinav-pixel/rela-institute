import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ureteric Stones - Rela Hospital",
  description: "Ureteric stones are very common especially in a hot country like India. Stones form in kidney and may remain there without giving trouble for many years. They",
  alternates: { canonical: `${SITE_URL}/department/urology/ureteric-stones` },
}

export default function page() {
  return (
    <Client/>
  )
}
