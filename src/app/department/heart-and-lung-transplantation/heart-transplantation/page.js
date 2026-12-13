import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Best Heart Transplant Hospital in India (Enquire & Know Cost)",
  description: "Rela Hospital in Chennai is one of the leading heart transplant hospital in India. Consult an experienced heart transplant surgeon.",
  alternates: { canonical: `${SITE_URL}/department/heart-and-lung-transplantation/heart-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
