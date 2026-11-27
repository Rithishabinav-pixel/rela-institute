import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Robotic Surgeries - Rela Hospital",
  description: "Learn about robotic gynaecological surgery at Rela Hospital's Women & Children's Hospital, a minimally invasive option with less postoperative pain and a shorter recovery period.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/robotic-surgeries` },
}

export default function page() {
  return (
    <Client/>
  )
}
