import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatic Encephalopathy Treatment: Symptom, Cause & Guide",
  description: "Get the best treatment for hepatic encephalopathy at Dr. Rela Institute. Know hepatic encephalopathy diagnosis & management guidelines.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatic-encephalopathy` },
}

export default function page() {
  return (
    <Client/>
  )
}
