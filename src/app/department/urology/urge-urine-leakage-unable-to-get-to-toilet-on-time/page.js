import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urge urine leakage- unable to get to toilet on time - Rela Hospital",
  description: "It is the complaint of involuntary leakage of urine accompanied by or immediately preceded by urgency.Urge incontinence is usually the result of overactivity",
  alternates: { canonical: `${SITE_URL}/department/urology/urge-urine-leakage-unable-to-get-to-toilet-on-time` },
}

export default function page() {
  return (
    <Client/>
  )
}
