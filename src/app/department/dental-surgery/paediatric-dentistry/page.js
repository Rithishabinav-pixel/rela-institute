import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Dentistry - Rela Hospital",
  description: "Learn about paediatric dentistry at Rela Hospital, covering oral health of infants, children and adolescents, including fluoride application, pulpectomy, stainless steel crowns and habit-breaking appliances.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/paediatric-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
