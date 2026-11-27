import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Diseases of the Pancreas - Rela Hospital",
  description: "Learn about diseases of the pancreas at Rela Hospital, including acute and chronic pancreatitis, pancreatic cancer, autoimmune pancreatitis and other causes, along with liver and pancreatic surgery and recovery.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/diseases-of-the-pancreas` },
}

export default function page() {
  return (
    <Client/>
  )
}
