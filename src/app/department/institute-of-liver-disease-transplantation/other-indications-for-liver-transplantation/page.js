import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Other indications for Liver Transplantation",
  description: "Liver transplantation in children is recommended to those who have severe liver damage due to acute liver failure, chronic liver failure or complications of cholestasis.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/other-indications-for-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
