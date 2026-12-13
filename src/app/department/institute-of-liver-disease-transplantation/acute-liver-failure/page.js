import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Acute Liver Failure: Symptoms, Cause, and Treatment",
  description: "Learn about Acute Liver Failure, its causes, symptoms, diagnosis, treatment options, and prevention for better liver health and recovery.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/acute-liver-failure` },
}

export default function page() {
  return (
    <Client/>
  )
}
