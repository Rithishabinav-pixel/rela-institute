import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Resection - Rela Hospital",
  description: "Learn about liver resection (hepatectomy) at Rela Hospital, including candidacy, surgical types, what to expect before and after surgery, recovery, and possible side effects.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-resection` },
}

export default function page() {
  return (
    <Client/>
  )
}
