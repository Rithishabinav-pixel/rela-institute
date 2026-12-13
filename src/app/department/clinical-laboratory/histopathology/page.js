import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Histopathology - Rela Hospital",
  description: "Histopathology is equipped with advanced tissue processing equipment’s, automated cryostat for intraoperative frozen sections consultation and fully automated",
  alternates: { canonical: `${SITE_URL}/department/clinical-laboratory/histopathology` },
}

export default function page() {
  return (
    <Client/>
  )
}
