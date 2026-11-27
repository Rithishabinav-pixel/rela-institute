import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Bile Duct Tumors - Rela Hospital",
  description: "Learn about bile duct tumors (cholangiocarcinoma), including symptoms, causes, types, risk factors, prevention, diagnosis and treatment options at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/bile-duct-tumors` },
}

export default function page() {
  return (
    <Client/>
  )
}
