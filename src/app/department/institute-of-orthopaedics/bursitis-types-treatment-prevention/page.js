import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Bursitis: Types, Treatment & Prevention",
  description: "Bursitis refers to the inflammation of the bursae, which are small fluid-filled sacs that provide cushioning and reduce friction between bones, tendons, and",
  alternates: { canonical: `${SITE_URL}/department/institute-of-orthopaedics/bursitis-types-treatment-prevention` },
}

export default function page() {
  return (
    <Client/>
  )
}
