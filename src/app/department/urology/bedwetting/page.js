import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Bedwetting - Rela Hospital",
  description: "Learn about bedwetting (nocturnal enuresis) in adults and children, including its causes, diagnosis, lifestyle measures, moisture alarms, medication, and frequently asked questions.",
  alternates: { canonical: `${SITE_URL}/department/urology/bedwetting` },
}

export default function page() {
  return (
    <Client/>
  )
}
