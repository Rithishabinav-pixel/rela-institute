import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Endoscopic Surgeries - Rela Hospital",
  description: "Learn about gynaecological endoscopic surgeries, including hysteroscopy, at Rela Institute's Women & Children's Hospital.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/endoscopic-surgeries` },
}

export default function page() {
  return (
    <Client/>
  )
}
