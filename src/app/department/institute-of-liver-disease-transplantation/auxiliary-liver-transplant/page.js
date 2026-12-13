import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Auxiliary Liver Transplantation Treatment in Chennai | Auxiliary Liver Transplant Surgery in India",
  description: "Dr. Rela Institute, top Auxiliary Liver Transplant Hospital in Chennai has originated success in so many cases of auxiliary liver transplantations by the best liver transplantation surgeons in India",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/auxiliary-liver-transplant` },
}

export default function page() {
  return (
    <Client/>
  )
}
