import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Gynae-Oncology - Rela Hospital",
  description: "Gynaecological cancer includes cervical cancer, uterine cancer, ovarian cancer, vaginal cancer, and Vulval cancer. These cancers can be diagnosed and treated",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/gynae-oncology` },
}

export default function page() {
  return (
    <Client/>
  )
}
