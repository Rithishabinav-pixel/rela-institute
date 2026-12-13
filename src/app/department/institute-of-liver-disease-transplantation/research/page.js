import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Research - Rela Hospital",
  description: "Research Clinical Research Safety of liver Transplantation Liver transplantation is a complex surgical procedure. Continuing research from around the world",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/research` },
}

export default function page() {
  return (
    <Client/>
  )
}
