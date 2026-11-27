import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Lung Transplantation - Rela Hospital",
  description: "Learn about lung transplantation at Rela Hospital, including candidacy, the different types of lung transplant procedures, recovery and life after a lung transplant.",
  alternates: { canonical: `${SITE_URL}/department/heart-and-lung-transplantation/lung-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
