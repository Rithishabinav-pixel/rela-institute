import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Antenatal Classes - Rela Hospital",
  description: "Antenatal classes also known as prenatal classes provide education and support to expectant parents. These classes address topics such as labour stage, pain",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/antenatal-classes` },
}

export default function page() {
  return (
    <Client/>
  )
}
