import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Menopausal & Preventive Care - Rela Hospital",
  description: "Learn about menopausal issues, its stages, diagnosis and treatments, along with related preventive care topics such as urinary incontinence, gynaecological cancers and cosmetic gynaecology.",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/menopausal-preventive-care` },
}

export default function page() {
  return (
    <Client/>
  )
}
