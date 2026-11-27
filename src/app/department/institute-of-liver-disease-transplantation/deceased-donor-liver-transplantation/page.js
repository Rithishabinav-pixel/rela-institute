import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Deceased Donor Liver Transplantation - Rela Hospital",
  description: "Learn about deceased donor (cadaver) liver transplantation at Rela Hospital, including the waiting list process, donor liver allocation, and what to expect while waiting.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/deceased-donor-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
