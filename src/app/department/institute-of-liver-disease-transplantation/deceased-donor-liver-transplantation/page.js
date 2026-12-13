import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Deceased Donor Liver Transplantation in Chennai | Dr Rela Institute, India",
  description: "Wait listing process for Deceased Donor Liver Transplantation in Chennai at Dr Rela Institute helps out patients with serious liver disease who do not have a suitable family donor.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/deceased-donor-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
