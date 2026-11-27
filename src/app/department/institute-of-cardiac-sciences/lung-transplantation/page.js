import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Lung Transplantation - Rela Hospital",
  description: "Learn about lung transplantation at Rela Hospital, including candidacy, the types of lung transplant procedures, recovery and outlook, and life after transplant.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/lung-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
