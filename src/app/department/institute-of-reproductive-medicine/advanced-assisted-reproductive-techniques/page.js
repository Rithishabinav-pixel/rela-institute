import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Advanced Assisted Reproductive Techniques - Rela Hospital",
  description: "Endometrial Receptivity Array is a genetic testing that is done by retrieving a small sample of endometrial lining from a woman’s uterus to determine the",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/advanced-assisted-reproductive-techniques` },
}

export default function page() {
  return (
    <Client/>
  )
}
