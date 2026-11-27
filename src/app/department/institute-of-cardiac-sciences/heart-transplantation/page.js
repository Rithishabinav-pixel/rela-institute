import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Heart Transplantation - Rela Hospital",
  description: "Learn about heart transplantation at Rela Hospital, including candidacy evaluation, LVAD therapy, the transplantation procedure, recovery and outlook, and life after transplant.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/heart-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
