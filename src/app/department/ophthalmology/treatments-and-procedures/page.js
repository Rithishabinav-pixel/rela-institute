import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Treatments and Procedures - Rela Hospital",
  description: "Infection of Conjunctiva known as Conjunctivitis and Cornea known as Keratitis is very common which is treated easily. It causes redness, pain, watering and",
  alternates: { canonical: `${SITE_URL}/department/ophthalmology/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
