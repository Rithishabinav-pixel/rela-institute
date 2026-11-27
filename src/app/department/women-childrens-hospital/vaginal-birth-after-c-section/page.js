import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Vaginal Birth After C Section - Rela Hospital",
  description: "Learn about VBAC (vaginal birth after caesarean section) at Rela Institute's Women & Children's Hospital, a carefully managed delivery option for suitable candidates.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/vaginal-birth-after-c-section` },
}

export default function page() {
  return (
    <Client/>
  )
}
