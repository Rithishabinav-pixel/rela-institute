import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Domino Liver Transplant - Rela Hospital",
  description: "Learn about Domino Liver Transplant, a procedure where a liver recipient receives a liver from a donor with familial amyloidosis, and why Rela Hospital is a leading centre for this surgery.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/domino-liver-transplant` },
}

export default function page() {
  return (
    <Client/>
  )
}
