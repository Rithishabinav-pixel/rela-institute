import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Gynae-Oncology - Rela Hospital",
  description: "Learn about gynaecological cancer diagnosis and treatment at Rela Institute's Women & Children's Hospital, including cervical, uterine, ovarian, vaginal and vulval cancers.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/gynae-oncology` },
}

export default function page() {
  return (
    <Client/>
  )
}
