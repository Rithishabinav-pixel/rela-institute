import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ascites Treatment in India: Symptoms, Causes & Guidelines",
  description: "At Rela, we treat all kinds of ascites treatment from mild to moderate ascites fluid buildup in the abdomen. Get consult with us to diagnose & cure.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/ascites` },
}

export default function page() {
  return (
    <Client/>
  )
}
