import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Treatments And Procedures - Rela Hospital",
  description: "Treatments & Procedures Obstretic and Gynaecological Scans Normal Pregnancy High Risk Pregnancy 3D Ultrasound Interventional Procedures Biopsies",
  alternates: { canonical: `${SITE_URL}/department/fetal-medicine/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
