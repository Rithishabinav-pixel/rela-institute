import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Adolescent Gynaecology - Rela Hospital",
  description: "Learn about adolescent gynaecology at Rela Hospital, covering common concerns in teenage girls including breast pain, vaginal discharge, menstrual disturbances and polycystic ovaries.",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/adolescent-gynaecology` },
}

export default function page() {
  return (
    <Client/>
  )
}
