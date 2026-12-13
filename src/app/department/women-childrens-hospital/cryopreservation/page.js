import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Cryopreservation - Rela Hospital",
  description: "The most reproductive activity for a woman lies in her early twenties. In this era, we find almost half of the women who fall in this reproductive age group",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/cryopreservation` },
}

export default function page() {
  return (
    <Client/>
  )
}
