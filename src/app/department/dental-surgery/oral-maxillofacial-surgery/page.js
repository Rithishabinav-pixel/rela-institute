import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Oral & Maxillofacial Surgery - Rela Hospital",
  description: "Learn about oral and maxillofacial surgery at Rela Hospital, covering maxillofacial trauma, orthognathic surgery, wisdom tooth removal, head and neck cancers and craniomaxillofacial procedures.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/oral-maxillofacial-surgery` },
}

export default function page() {
  return (
    <Client/>
  )
}
