import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Pelvic Floor Exercises in Females - Rela Hospital",
  description: "The pelvic floor is a complex layer of muscles and ligaments which stretches like a hammock from the pubic bone at the front of your pelvis to the coccyx at",
  alternates: { canonical: `${SITE_URL}/department/urology/pelvic-floor-exercises-in-females` },
}

export default function page() {
  return (
    <Client/>
  )
}
