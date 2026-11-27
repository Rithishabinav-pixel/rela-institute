import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Split Liver Transplantation - Rela Hospital",
  description: "Learn how split liver transplantation divides one deceased-donor liver between a child and an adult recipient, including the surgical process, recovery timeline and post-operative risks.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/split-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
