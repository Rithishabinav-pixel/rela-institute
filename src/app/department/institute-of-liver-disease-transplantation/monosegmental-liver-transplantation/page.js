import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Monosegmental Liver Transplantation in Chennai | Surgical Treatment for Monosegmental in India",
  description: "Monosegmental liver diseases is commonly seen in new borns. Rela Hospital, Chennai has the expert team of liver specialists who provide the best treatment for monosegmental liver diseases.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/monosegmental-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
