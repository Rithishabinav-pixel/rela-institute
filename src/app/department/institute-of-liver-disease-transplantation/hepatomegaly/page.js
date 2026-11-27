import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatomegaly - Rela Hospital",
  description: "Learn about hepatomegaly (an enlarged liver), including its causes, risk factors, prevention, diagnosis, treatment and possible complications.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatomegaly` },
}

export default function page() {
  return (
    <Client/>
  )
}
