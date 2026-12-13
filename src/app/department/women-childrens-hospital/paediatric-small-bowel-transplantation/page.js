import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Small Bowel Transplantation - Rela Hospital",
  description: "The small intestine is the most important part of the digestive system, as it breaks down food into smaller particles, which the body absorbs to create",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/paediatric-small-bowel-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
