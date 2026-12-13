import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Bile Duct Tumor Treatment India: Obstruction, Stone Removal",
  description: "Get treated for common bile duct tumors, blockage, removal of stone, and cancerous symptoms at Dr. Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/bile-duct-tumors` },
}

export default function page() {
  return (
    <Client/>
  )
}
