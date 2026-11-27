import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Portal Hypertension - Rela Hospital",
  description: "Learn about portal hypertension at Rela Hospital, including its causes, symptoms, clinical signs, diagnostic tests, prevention, and when to consult a healthcare provider.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/portal-hypertension` },
}

export default function page() {
  return (
    <Client/>
  )
}
