import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Scientific Publications - Rela Hospital",
  description: "1. Rammohan A, Reddy MS, Narasimhan G, Rajalingam R, Kaliamoorthy I, Shanmugam N, Rela M. Auxiliary Partial Orthotopic Liver Transplantation for Selected",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/scientific-publications` },
}

export default function page() {
  return (
    <Client/>
  )
}
