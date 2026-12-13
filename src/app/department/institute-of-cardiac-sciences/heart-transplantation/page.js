import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Heart Transplantation - Rela Hospital",
  description: "A heart transplant becomes necessary to save a patient’s life when the heart is no longer functioning properly because of chronic cardiovascular disease.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/heart-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
