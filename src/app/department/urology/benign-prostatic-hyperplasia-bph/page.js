import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Benign Prostatic Hyperplasia (BPH) - Rela Hospital",
  description: "Learn about Benign Prostatic Hyperplasia (BPH), a non-cancerous enlargement of the prostate, including its symptoms, diagnosis, general measures, medicines and surgical treatment options.",
  alternates: { canonical: `${SITE_URL}/department/urology/benign-prostatic-hyperplasia-bph` },
}

export default function page() {
  return (
    <Client/>
  )
}
