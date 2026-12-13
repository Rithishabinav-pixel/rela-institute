import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Pancreatic Diseases Treatment (Acute & Chronic Pancreatitis)",
  description: "Learn about pancreatic diseases, their causes, symptoms, treatment options, and surgery risks in this detailed, easy-to-understand guide.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/diseases-of-the-pancreas` },
}

export default function page() {
  return (
    <Client/>
  )
}
