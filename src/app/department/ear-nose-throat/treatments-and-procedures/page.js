import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ear, Nose & Throat: Treatments & Procedures - Rela Hospital",
  description: "View the OPD and theatre procedures offered by the Ear, Nose & Throat department at Dr. Rela Institute and Medical Centre, including nasal endoscopy, FESS, septoplasty, tonsillectomy, mastoidectomy, and more.",
  alternates: { canonical: `${SITE_URL}/department/ear-nose-throat/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
