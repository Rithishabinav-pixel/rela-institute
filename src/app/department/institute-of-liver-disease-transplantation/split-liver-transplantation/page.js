import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Split Liver Transplantation - Rela Hospital",
  description: "The liver is a powerful organ in the human body, performing over 500 functions that keep us alive. It has the distinction of being the only organ in the human",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/split-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
