import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Treatment for Male Urinary Problems | Rela Hospital",
  description: "Difficulties in passing urine in males, may cause due to urinary tract infections. Dr. Rela Hospital is providing the best treatment with high quality medication and surgical procedures for the patients suffering with urinary problems.",
  alternates: { canonical: `${SITE_URL}/department/urology/difficulties-in-passing-urine-in-males` },
}

export default function page() {
  return (
    <Client/>
  )
}
