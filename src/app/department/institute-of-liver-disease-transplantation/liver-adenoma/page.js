import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Adenoma - Rela Hospital",
  description: "Learn about liver adenoma (hepatocellular adenoma), a rare benign liver tumour, including its types, causes, symptoms, diagnosis, treatment and complications.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-adenoma` },
}

export default function page() {
  return (
    <Client/>
  )
}
