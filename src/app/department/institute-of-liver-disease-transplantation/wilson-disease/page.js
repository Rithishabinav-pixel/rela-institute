import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "What is Wilson's Disease?",
  description: "Wilson's disease, also known as hepatolenticular degeneration, is a rare genetic disorder characterized by the accumulation of copper in various organs of the body, particularly the liver and brain.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/wilson-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
