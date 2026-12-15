import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Uterine Transplantation: Treatments and Procedures - Rela Hospital",
  description: "Learn about the Uterine Transplantation program at Rela Hospital, from evaluation of the infertile couple through to embryo transfer and follow up.",
  alternates: { canonical: `${SITE_URL}/department/uterine-transplantation/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
