import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Preventive and Interceptive Orthodontics in Chennai | Pediatric Dentistry Treatment in India",
  description: "Pediatric Dentistry department has expert dental specialists at Rela Hospital who are experienced in identifying dental problems in children and manage them with utmost care and concern.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/preventive-and-interceptive-dentistry` },
}

export default function page() {
  return (
    <Client/>
  )
}
