import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urinary Tract Infections - Rela Hospital",
  description: "Learn about urinary tract infections (UTIs), including the symptoms of lower and upper tract infections, and the common causes and risk factors behind them.",
  alternates: { canonical: `${SITE_URL}/department/urology/urinary-tract-infections` },
}

export default function page() {
  return (
    <Client/>
  )
}
