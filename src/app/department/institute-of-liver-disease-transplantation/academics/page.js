import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Academics - Rela Hospital",
  description: "Learn about the Post Doctoral Fellowships, clinical observerships, research fellowships, and other academic and learning opportunities offered by the Institute of Liver Disease & Transplantation at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/academics` },
}

export default function page() {
  return (
    <Client/>
  )
}
