import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Reproductive Gynaecology & Infertility - Rela Hospital",
  description: "Learn about reproductive gynaecology services at Rela Hospital, including menstrual disorders, fertility assessment and treatments, infertility causes, ovarian cysts and contraception options.",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/reproductive-gynaecology-infertility` },
}

export default function page() {
  return (
    <Client/>
  )
}
