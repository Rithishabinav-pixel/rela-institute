import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Budd Chiari Syndrome Treatment: Symptoms & Causes",
  description: "Budd-Chiari Syndrome is a rare liver vein disorder causing clots, liver damage, and complications. Learn causes, symptoms, and treatments.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/budd-chiari-syndrome` },
}

export default function page() {
  return (
    <Client/>
  )
}
