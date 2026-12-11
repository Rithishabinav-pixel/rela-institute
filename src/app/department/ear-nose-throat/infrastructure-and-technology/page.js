import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "ENT Infrastructure & Technology - Rela Hospital",
  description: "Explore the theatre equipment and technology used by the Ear, Nose & Throat department at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/ear-nose-throat/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
