import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Preventive and Interceptive Dentistry - Rela Hospital",
  description: "Preventive and interceptive dentistry for children below 15 years at Rela Hospital, addressing teething, cavities and jaw alignment with fluoride application, pit & fissure sealants, habit-breaking appliances and space maintainers.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/preventive-and-interceptive-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
