import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Reproductive Gynaecology & Infertility Hospital in Chennai | Dr. Rela Institute",
  description: "Get best fertility treatments in Chennai at Dr. Rela Institute for all kinds of infertility problems with latest surgical procedures by expertise team of reproductive gynaecology.",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/reproductive-gynaecology-infertility` },
}

export default function page() {
  return (
    <Client/>
  )
}
