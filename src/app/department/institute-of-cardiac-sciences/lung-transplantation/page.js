import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Lung Transplantation - Rela Hospital | Institute of Cardiac Sciences",
  description: "Over the past 35 years, lung transplantation has become a viable treatment option for patients with a variety of end-stage lung diseases.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/lung-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
