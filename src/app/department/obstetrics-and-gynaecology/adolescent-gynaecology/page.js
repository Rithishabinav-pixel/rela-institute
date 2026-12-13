import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Adolescent Gynaecology Centre | Best Gynaecology Hospital in Chennai",
  description: "Get best treatment adolescent gynaecology problems like breast pain, vaginal discharge, menstrual issues and polycystic ovaries from specialists at Rela Hospital in Chennai",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/adolescent-gynaecology` },
}

export default function page() {
  return (
    <Client/>
  )
}
