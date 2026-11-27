import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Special Care Dentistry - Rela Hospital",
  description: "Learn about special care dentistry at Rela Hospital, where patients with liver, kidney, neurological or other medical conditions, hospitalised patients and pregnant women receive dental care coordinated with their physicians.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/special-care-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
