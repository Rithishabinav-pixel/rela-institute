import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Fetal Medicine Treatments & Procedures - Rela Hospital",
  description: "Explore fetal medicine treatments and procedures at Dr. Rela Institute, including obstetric and gynaecological scans, 3D ultrasound, interventional procedures, prenatal diagnostic tests such as CVS and amniocentesis, and fetal therapeutic procedures.",
  alternates: { canonical: `${SITE_URL}/department/fetal-medicine/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
