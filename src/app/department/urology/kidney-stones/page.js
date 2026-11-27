import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Kidney Stones - Rela Hospital",
  description: "Learn about kidney stones, including how they form, their types, symptoms, diagnosis, metabolic stone screening, and medical and surgical treatment options.",
  alternates: { canonical: `${SITE_URL}/department/urology/kidney-stones` },
}

export default function page() {
  return (
    <Client/>
  )
}
