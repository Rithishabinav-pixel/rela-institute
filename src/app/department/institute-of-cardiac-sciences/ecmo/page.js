import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "ECMO - Rela Hospital",
  description: "Learn about ECMO (Extracorporeal Membrane Oxygenation) at Rela Hospital, a life support machine that replaces heart and lung function, including its use in COVID-19 care and the procedure involved.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/ecmo` },
}

export default function page() {
  return (
    <Client/>
  )
}
