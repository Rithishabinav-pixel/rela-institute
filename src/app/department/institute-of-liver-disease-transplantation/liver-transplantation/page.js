import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Transplantation: Criteria, Surgery, Procedure & Recovery",
  description: "A liver transplant is a complex surgical procedure in which a diseased or malfunctioning liver is replaced with a healthy liver from a deceased or living donor.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
