import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Laparoscopic Surgeries - Rela Hospital",
  description: "Learn about laparoscopic gynaecological surgeries at Rela Hospital's Women & Children's Hospital, including procedures for fibroids, ovarian tumours and infertility.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/laparoscopic-surgeries` },
}

export default function page() {
  return (
    <Client/>
  )
}
