import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Portal Hypertension Treatment: Causes, Signs & Diagnosis",
  description: "Get the best treatment & management for portal hypertension at Dr. Rela Hospital. Book an appointment with us today.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/portal-hypertension` },
}

export default function page() {
  return (
    <Client/>
  )
}
