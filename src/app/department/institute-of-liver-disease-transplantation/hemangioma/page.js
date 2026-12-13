import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hemangioma: Symptoms, Diagnosis, and Treatment",
  description: "Learn about hemangiomas, their causes, symptoms, types, diagnosis, and treatment options for children and adults.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hemangioma` },
}

export default function page() {
  return (
    <Client/>
  )
}
