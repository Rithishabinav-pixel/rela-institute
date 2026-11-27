import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Living Donor Liver Transplantation - Rela Hospital",
  description: "Learn about living donor liver transplantation at Rela Hospital, including donor eligibility, assessment, risks, surgery and recovery.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/living-donor-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
