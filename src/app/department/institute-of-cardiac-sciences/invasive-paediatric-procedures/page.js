import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Invasive Paediatric Procedures | Best Pediatric Cardiology Hospital in Chennai",
  description: "Dr. Rela Hospital is one of the top Pediatric Specialist hospital in Chennai, providing the best treatment for the children with heart disease in India.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/invasive-paediatric-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
