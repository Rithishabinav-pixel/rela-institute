import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Obstetrics Services - Rela Hospital",
  description: "Learn about obstetrics services at Rela Hospital, including management of high-risk pregnancies, antenatal care, delivery options and our neonatal intensive care facilities.",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/obstetrics-services` },
}

export default function page() {
  return (
    <Client/>
  )
}
