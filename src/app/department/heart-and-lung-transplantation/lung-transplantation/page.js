import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Best Lung Transplant Hospital in India (Enquire & Know Cost)",
  description: "Rela Hospital in Chennai is one of the best lung transplant hospital in India. With over 67+ double lung transplant surgery | Lung Transplant Cost | Procedure",
  alternates: { canonical: `${SITE_URL}/department/heart-and-lung-transplantation/lung-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
