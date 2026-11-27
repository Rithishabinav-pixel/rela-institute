import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Budd Chiari Syndrome - Rela Hospital",
  description: "Learn about Budd-Chiari syndrome (hepatic vein thrombosis), including its causes, symptoms, types, diagnosis, treatment, risk factors and prevention.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/budd-chiari-syndrome` },
}

export default function page() {
  return (
    <Client/>
  )
}
