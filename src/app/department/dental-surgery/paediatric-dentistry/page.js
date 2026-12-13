import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Dentistry in Chennai | Dr. Rela Hospital, India",
  description: "Paediatric dentistry deals with oral health of infants, children and adolescents. Rela Hospital has paediatric specialists who offer different kinds of dental treatments.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/paediatric-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
