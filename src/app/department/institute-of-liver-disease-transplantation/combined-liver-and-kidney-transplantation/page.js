import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Combined Liver and Kidney Transplantation - Rela Hospital",
  description: "Learn about combined liver and kidney transplantation (CLKT) at Rela Hospital, including who needs it, surgical risks, and the step-by-step transplant procedure.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/combined-liver-and-kidney-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
