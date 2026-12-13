import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Achievements - Rela Hospital",
  description: "Achievements First Geriatric Emergency unit in India As a team we have saved more than 2000 lives in the past two years",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
