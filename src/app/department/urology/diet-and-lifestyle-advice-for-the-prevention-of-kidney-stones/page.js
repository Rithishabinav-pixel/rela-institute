import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Diet And Lifestyle Advice For The Prevention Of Kidney Stones - Rela Hospital",
  description: "Dietary and lifestyle guidance for preventing kidney stones, covering fluid intake, salt and calcium intake, and specific dietary advice for calcium oxalate and uric acid stone formers.",
  alternates: { canonical: `${SITE_URL}/department/urology/diet-and-lifestyle-advice-for-the-prevention-of-kidney-stones` },
}

export default function page() {
  return (
    <Client/>
  )
}
