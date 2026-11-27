import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ophthalmology: Treatments & Procedures - Rela Hospital",
  description: "Learn about eye care treatments and procedures offered by the Ophthalmology department at Dr. Rela Institute and Medical Centre, including cataract, LASIK, PRK, glaucoma and diabetic retinopathy surgery, paediatric ophthalmology, and robotic eye surgery.",
  alternates: { canonical: `${SITE_URL}/department/ophthalmology/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
