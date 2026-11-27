import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Transplantation - Rela Hospital",
  description: "Learn about liver transplantation at Rela Hospital, including when it's needed, donor matching, risks, preparation, recovery and self-care after surgery.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
