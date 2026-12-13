import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Top Cardiac Sciences Hospitals in India | Dr. Rela Institute, Chennai",
  description: "Rela Institute is one of leading Cardiac Hospital in India. The hospital provides state of the art infrastructure facilities in Chennai, India. Cardiac department consists of Electrocardiography, Treadmill Test, 3D Echocardiography and many more.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/infrastructure-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
