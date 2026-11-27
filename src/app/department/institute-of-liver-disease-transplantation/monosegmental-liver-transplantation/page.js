import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Monosegmental Liver Transplantation - Rela Hospital",
  description: "Learn about monosegmental liver transplantation at Rela Hospital, a reduced-size liver transplant technique for infants with liver failure.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/monosegmental-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
