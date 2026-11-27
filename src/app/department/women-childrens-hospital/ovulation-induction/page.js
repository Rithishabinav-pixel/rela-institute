import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ovulation Induction - Rela Hospital",
  description: "Learn about ovulation induction at the Women & Children's Hospital at Rela Institute, using infertility medication and hormonal therapy to stimulate egg development and release.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/ovulation-induction` },
}

export default function page() {
  return (
    <Client/>
  )
}
