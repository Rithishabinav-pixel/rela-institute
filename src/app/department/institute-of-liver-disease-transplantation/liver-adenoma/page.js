import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatocellular Adenoma (Liver Adenoma): Causes, Symptoms & Treatment",
  description: "Learn about Hepatocellular Adenoma, its causes, symptoms, and treatment options at Dr Rela Hospital, Chennai.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-adenoma` },
}

export default function page() {
  return (
    <Client/>
  )
}
