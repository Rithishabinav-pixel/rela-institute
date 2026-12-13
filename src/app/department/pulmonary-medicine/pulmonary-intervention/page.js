import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Pulmonary Intervention - Rela Hospital",
  description: "Endobronchial Ultrasound (EBUS) is a cutting-edge, minimally invasive diagnostic procedure used to evaluate the lungs and surrounding structures, including",
  alternates: { canonical: `${SITE_URL}/department/pulmonary-medicine/pulmonary-intervention` },
}

export default function page() {
  return (
    <Client/>
  )
}
