import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Benign Prostatic Hyperplasia (BPH) - Rela Hospital",
  description: "The prostate gland is found only in men. It lies below the bladder. The tube which passes urine from the bladder (the urethra) runs through the middle of the",
  alternates: { canonical: `${SITE_URL}/department/urology/benign-prostatic-hyperplasia-bph` },
}

export default function page() {
  return (
    <Client/>
  )
}
