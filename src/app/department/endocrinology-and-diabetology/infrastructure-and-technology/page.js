import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Endocrinology & Diabetology Infrastructure & Technology - Rela Hospital",
  description: "Explore the facilities and services offered by the Endocrinology & Diabetology department at Rela Hospital, including inpatient diabetes care, tele consultation and diabetes education.",
  alternates: { canonical: `${SITE_URL}/department/endocrinology-and-diabetology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
