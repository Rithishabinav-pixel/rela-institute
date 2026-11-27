import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Heart Transplantation - Rela Hospital",
  description: "Learn about heart transplantation at Rela Hospital, including candidacy evaluation, the Left Ventricular Assist Device (LVAD), the transplantation procedure, recovery and life after a heart transplant.",
  alternates: { canonical: `${SITE_URL}/department/heart-and-lung-transplantation/heart-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
