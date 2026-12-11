import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Cardiothoracic Anaesthesia Infrastructure & Technology - Rela Hospital",
  description: "Explore the advanced infrastructure and technology used by the Cardiothoracic Anaesthesia department at Rela Hospital, including the cardiothoracic operation theatre, ECMO and the cardiothoracic intensive care unit.",
  alternates: { canonical: `${SITE_URL}/department/cardiothoracic-anaesthesia/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
