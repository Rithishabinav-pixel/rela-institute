import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatorenal Syndrome Treatment: Types, Symptom, Diagnosis",
  description: "Learn about Hepatorenal Syndrome; its causes, symptoms, diagnosis, and treatment options for managing this serious liver-related kidney disorder.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatorenal-syndrome` },
}

export default function page() {
  return (
    <Client/>
  )
}
