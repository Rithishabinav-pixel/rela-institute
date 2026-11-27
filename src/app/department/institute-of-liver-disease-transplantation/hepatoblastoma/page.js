import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatoblastoma - Rela Hospital",
  description: "Learn about hepatoblastoma, a rare childhood liver cancer, including its stages, causes, symptoms, diagnosis, treatment options and possible complications.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatoblastoma` },
}

export default function page() {
  return (
    <Client/>
  )
}
