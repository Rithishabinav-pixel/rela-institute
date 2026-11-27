import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Swap Liver Transplant - Rela Hospital",
  description: "Learn about swap liver transplantation at Rela Hospital, a method used when a living related donor's liver is incompatible with the recipient.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/swap-liver-transplant` },
}

export default function page() {
  return (
    <Client/>
  )
}
