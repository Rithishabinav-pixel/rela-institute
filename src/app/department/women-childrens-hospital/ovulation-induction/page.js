import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ovulation Induction - Rela Hospital",
  description: "Ovulation induction uses infertility medication and hormonal therapy to stimulate the development and release of one or more eggs from the ovary.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/ovulation-induction` },
}

export default function page() {
  return (
    <Client/>
  )
}
