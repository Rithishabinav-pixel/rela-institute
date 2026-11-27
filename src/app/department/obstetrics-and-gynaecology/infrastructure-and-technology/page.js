import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Obstetrics and Gynaecology Infrastructure & Technology - Rela Hospital",
  description: "Key infrastructure highlights of the Obstetrics and Gynaecology department at Rela Hospital, including a multispecialty trauma team, an 18-bed emergency room with international triaging, a fleet of advanced ambulances, and dedicated liver emergency care facilities.",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
