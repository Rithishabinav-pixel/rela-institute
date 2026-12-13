import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Chronic Liver Disease Treatment: Signs, Symptoms & Causes",
  description: "Learn how chronic liver disease is diagnosed, treated, and managed, including lifestyle changes, medications, complications, and future therapies.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/management-of-chronic-liver-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
