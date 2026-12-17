import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Neurosurgery Treatments & Procedures - Rela Hospital",
  description: "Explore treatments and procedures offered by the Neurosurgery department at Rela Hospital for conditions affecting the brain, spine and spinal cord, including neurotrauma, neuro-oncology, neurovascular and spinal disorders.",
  alternates: { canonical: `${SITE_URL}/department/neurosurgery/treatment-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
