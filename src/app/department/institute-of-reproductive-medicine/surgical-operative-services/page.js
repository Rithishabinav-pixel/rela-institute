import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Surgical Operative Services - Rela Hospital",
  description: "Learn about the surgical operative services offered by the Institute of Reproductive Medicine at Rela Hospital, including Laparoscopy, Hysteroscopy, Myomectomy, and Tubal Cannulation.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/surgical-operative-services` },
}

export default function page() {
  return (
    <Client/>
  )
}
