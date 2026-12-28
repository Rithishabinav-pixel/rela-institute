import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "RILDT's infrastructure includes a Da Vinci robotic surgical platform, the world's largest liver ICU, a dedicated liver emergency ambulance and 14 advanced operating theatres.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
