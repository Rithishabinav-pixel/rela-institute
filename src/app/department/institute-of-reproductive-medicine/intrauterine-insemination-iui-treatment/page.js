import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Intrauterine Insemination (IUI) Treatment - Rela Hospital",
  description: "Intrauterine Insemination also known as artificial insemination, is a simple procedure that is usually recommended for those women with healthy, patent",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/intrauterine-insemination-iui-treatment` },
}

export default function page() {
  return (
    <Client/>
  )
}
