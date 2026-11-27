import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hemangioma - Rela Hospital",
  description: "Learn about hemangioma at Rela Hospital, including its causes, symptoms, types, diagnosis, treatment options, and who to consult for this common vascular birthmark.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hemangioma` },
}

export default function page() {
  return (
    <Client/>
  )
}
