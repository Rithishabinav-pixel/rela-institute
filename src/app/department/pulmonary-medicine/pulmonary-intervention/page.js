import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "EBUS Endobronchial Ultrasound / Pulmonary Intervention - Rela Hospital",
  description: "Learn how Endobronchial Ultrasound (EBUS) works as a minimally invasive diagnostic procedure for evaluating the lungs and lymph nodes, its clinical advantages, and its role in diagnosing and staging lung cancer.",
  alternates: { canonical: `${SITE_URL}/department/pulmonary-medicine/pulmonary-intervention` },
}

export default function page() {
  return (
    <Client/>
  )
}
