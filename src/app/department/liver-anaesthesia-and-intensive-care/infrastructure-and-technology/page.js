import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Infrastructure and Technology - Rela Hospital",
  description: "We possess a 36-bed strong liver ICU and a 24-bed liver transplant ICU specially designed to provide 24/7 adult and pediatric liver care at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/liver-anaesthesia-and-intensive-care/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
