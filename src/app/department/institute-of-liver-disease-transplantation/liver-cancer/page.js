import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Best Liver Cancer Treatment in India | Liver Cancer Hospital",
  description: "Best liver cancer treatment hospital in India at Dr. Rela Institute. Book appointment online with liver cancer specialists for advanced treatments in India.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-cancer` },
}

export default function page() {
  return (
    <Client/>
  )
}
