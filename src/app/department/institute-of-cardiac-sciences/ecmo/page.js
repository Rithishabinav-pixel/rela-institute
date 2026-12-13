import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "ECMO - Rela Hospital",
  description: "Extracorporeal membrane oxygenation (ECMO) is a life support machine. People who need ECMO have a severe and life-threatening illness that stops their heart",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/ecmo` },
}

export default function page() {
  return (
    <Client/>
  )
}
