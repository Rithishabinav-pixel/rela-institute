import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Endoscopic Surgeries - Rela Hospital",
  description: "Endoscopy procedures in gynaecology include hysteroscopy procedures. Hysteroscopy is done through the vagina for assessing the inner problems of the uterus.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/endoscopic-surgeries` },
}

export default function page() {
  return (
    <Client/>
  )
}
