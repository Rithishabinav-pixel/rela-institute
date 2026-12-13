import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Conservative Dentistry Treatment in Chennai | Rela Institute, India",
  description: "Dr. Rela Hospital provides top dental procedures that concentrate on preserving natural tooth structure. Get Conservative Dentistry Treatment in Chennai at Rela Institute Now!",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/conservative-dentistry-preserving-tooth-structure` },
}

export default function page() {
  return (
    <Client/>
  )
}
