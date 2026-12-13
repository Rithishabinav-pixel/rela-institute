import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Best Gallbladder Specialist in India (Gallbladder Removal Surgery)",
  description: "Gallbladder Disease: Rela Hospital is one of the best hospitals for gallbladder surgery in Chennai. For more information about the removal cost, contact us",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/gall-bladder-diseases` },
}

export default function page() {
  return (
    <Client/>
  )
}
