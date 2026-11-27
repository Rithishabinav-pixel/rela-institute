import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Galactosemia - Rela Hospital",
  description: "Learn about galactosemia, a rare inherited disorder of galactose metabolism, including its symptoms, causes, types, diagnosis, treatment, diet and complications.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/galactosemia` },
}

export default function page() {
  return (
    <Client/>
  )
}
