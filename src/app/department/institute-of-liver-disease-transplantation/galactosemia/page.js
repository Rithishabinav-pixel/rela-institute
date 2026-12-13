import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Galactosemia Disease Treatment: Symptoms & Causes",
  description: "Galactosemia is a rare genetic disorder; learn about its symptoms, causes, diagnosis, treatment, and dietary management.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/galactosemia` },
}

export default function page() {
  return (
    <Client/>
  )
}
