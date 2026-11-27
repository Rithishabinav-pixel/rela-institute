import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Coronary Artery Bypass Grafting - Rela Hospital",
  description: "Coronary Artery Bypass Grafting is recommended for patients suffering from severe Coronary Artery Disease. Learn about On Pump and Off Pump CABG at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/cardiothoracic-and-vascular-surgery/coronary-artery-bypass-grafting` },
}

export default function page() {
  return (
    <Client/>
  )
}
