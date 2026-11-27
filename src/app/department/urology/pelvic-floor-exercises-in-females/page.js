import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Pelvic Floor Exercises In Females - Rela Hospital",
  description: "Learn what the pelvic floor is, why it weakens in females and males, and how to correctly perform slow and fast pelvic floor contraction exercises to improve bladder control.",
  alternates: { canonical: `${SITE_URL}/department/urology/pelvic-floor-exercises-in-females` },
}

export default function page() {
  return (
    <Client/>
  )
}
