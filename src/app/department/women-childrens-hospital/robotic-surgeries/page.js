import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Robotic Surgeries - Rela Hospital",
  description: "Robotic surgery is minimally invasive Surgery where postoperative pain is comparatively less than laparoscopic surgeries. All gynaecological surgeries can be",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/robotic-surgeries` },
}

export default function page() {
  return (
    <Client/>
  )
}
