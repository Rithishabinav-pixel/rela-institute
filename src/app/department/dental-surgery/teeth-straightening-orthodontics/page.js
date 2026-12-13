import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Teeth Straightening Orthodontic Treatment in Chennai | Dr. Rela Institute, India",
  description: "Teeth Straightening Orthodontic Treatment in Chennai at Dr. Rela Institute offers teeth straightening techniques ranging from the conventional metal braces to the tooth colored ceramic braces.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/teeth-straightening-orthodontics` },
}

export default function page() {
  return (
    <Client/>
  )
}
