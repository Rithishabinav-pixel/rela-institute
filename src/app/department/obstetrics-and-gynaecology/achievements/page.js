import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Achievements - Rela Hospital",
  description: "Key achievements of the Obstetrics and Gynaecology department at Rela Institute, including India's first Geriatric Emergency unit and thousands of lives saved by the team.",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/achievements` },
}

export default function page() {
  return (
    <Client/>
  )
}
