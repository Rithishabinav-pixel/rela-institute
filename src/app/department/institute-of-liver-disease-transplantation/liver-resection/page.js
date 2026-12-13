import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Resection (Hepatectomy): Procedure, Recovery, and Care",
  description: "Learn about liver resection, who qualifies, surgery process, recovery, and post-surgery care for better health outcomes.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-resection` },
}

export default function page() {
  return (
    <Client/>
  )
}
