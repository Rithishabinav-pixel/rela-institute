import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Percutaneous Valvuloplasty - Rela Hospital",
  description: "A Percutaneous Valvuloplasty is a technique where a single or multiple balloon are inserted beneath the skin and then get inflated to open a stenotic valve.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/percutaneous-valvuloplasty` },
}

export default function page() {
  return (
    <Client/>
  )
}
