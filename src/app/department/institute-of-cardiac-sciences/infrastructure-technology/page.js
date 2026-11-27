import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Cardiac Sciences Infrastructure & Technology - Rela Hospital",
  description: "Learn about the diagnostic infrastructure and technology used by the Institute of Cardiac Sciences at Rela Hospital, including ECG, 3D echocardiography, cardiac CT and MRI, Holter monitoring and nuclear imaging.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/infrastructure-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
