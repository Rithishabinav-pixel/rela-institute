import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Clinical Biochemistry - Rela Hospital",
  description: "We ensure that the patient receive accurate results in the shortest possible time with our fully automated clinical chemistry analyzers which are manned by",
  alternates: { canonical: `${SITE_URL}/department/clinical-laboratory/clinical-biochemistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
