import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatorenal Syndrome - Rela Hospital",
  description: "Learn about hepatorenal syndrome at Rela Hospital, including its types, causes, symptoms, diagnosis, treatment, prevention, and the pathophysiology behind this liver disease complication.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatorenal-syndrome` },
}

export default function page() {
  return (
    <Client/>
  )
}
