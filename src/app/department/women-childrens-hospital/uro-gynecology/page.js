import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Uro-Gynecology - Rela Hospital",
  description: "Learn about uro-gynecology care at Rela Institute's Women & Children's Hospital, including treatment for urinary incontinence and related uterine problems.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/uro-gynecology` },
}

export default function page() {
  return (
    <Client/>
  )
}
