import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Oral & Maxillofacial Surgery | Dr. Rela Hospital in Chennai, India",
  description: "At Rela Hospital, Oral & Maxillofacial Surgery speciality attends to all dental emergencies like RTA (Road Traffic Accidents) and trauma due to assault, fall and sports injuries.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/oral-maxillofacial-surgery` },
}

export default function page() {
  return (
    <Client/>
  )
}
