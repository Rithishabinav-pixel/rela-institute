import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Laparoscopic Surgeries - Rela Hospital",
  description: "Laparoscopic surgeries can be done for removing the uterus or fallopian tubes or ovaries in case of heavy menstrual bleeding during periods, fibroid uterus,",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/laparoscopic-surgeries` },
}

export default function page() {
  return (
    <Client/>
  )
}
