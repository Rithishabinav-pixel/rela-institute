import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Gallbladder Polyps - Rela Hospital",
  description: "Learn about gallbladder polyps, including their types, causes, symptoms, risk factors, complications, diagnosis and treatment options, including when surgery is recommended.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/gallbladder-polyps` },
}

export default function page() {
  return (
    <Client/>
  )
}
