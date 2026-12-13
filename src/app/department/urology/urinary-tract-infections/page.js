import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urinary Tract Infections - Rela Hospital",
  description: "Urinary tract infection (UTI) is an infection from microbes. These are organisms that are too small to be seen without a microscope. Most UTIs are caused by",
  alternates: { canonical: `${SITE_URL}/department/urology/urinary-tract-infections` },
}

export default function page() {
  return (
    <Client/>
  )
}
