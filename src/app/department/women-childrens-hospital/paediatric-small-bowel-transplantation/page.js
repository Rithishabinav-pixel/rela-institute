import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Small Bowel Transplantation - Rela Hospital",
  description: "Learn about paediatric small bowel (intestinal) and multivisceral transplantation at the Women & Children's Hospital at Rela Institute, for patients with irreversible intestinal failure.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/paediatric-small-bowel-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
