import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Institute of Neuro Sciences: Treatments and Procedures - Rela Hospital",
  description: "Learn about the diagnosis and the treatments and procedures offered at Rela Hospital's Institute of Neuro Sciences, including functional Neuro Sciencess, cerebrovascular and endovascular neurosurgery, neuro-oncology and epileptology.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-neuro-sciences/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
