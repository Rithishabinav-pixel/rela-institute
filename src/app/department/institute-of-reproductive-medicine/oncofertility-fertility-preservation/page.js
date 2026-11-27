import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Oncofertility & Fertility Preservation - Rela Hospital",
  description: "Learn about oncofertility and fertility preservation at Rela Hospital, including egg, sperm and embryo freezing options for cancer patients and others facing fertility-threatening treatments or conditions.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/oncofertility-fertility-preservation` },
}

export default function page() {
  return (
    <Client/>
  )
}
