import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver & Kidney Transplant Hospital In India: (Procedure & Cost)",
  description: "Rela team has done many successful combined liver & kidney transplantation surgery for patients suffering from liver and kidney failure.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/combined-liver-and-kidney-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
