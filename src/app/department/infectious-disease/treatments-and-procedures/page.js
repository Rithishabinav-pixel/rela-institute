import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Treatments and Procedures - Rela Hospital",
  description: "To diagnose infectious diseases the doctors may prescribe the following tests",
  alternates: { canonical: `${SITE_URL}/department/infectious-disease/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
