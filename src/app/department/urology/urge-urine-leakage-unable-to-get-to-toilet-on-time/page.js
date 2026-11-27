import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Urge Urine Leakage - Unable To Get To Toilet On Time - Rela Hospital",
  description: "Learn about urge urinary incontinence, caused by overactivity of the bladder's detrusor muscles, including its causes, diagnosis, general and medical treatments, and surgical options such as Botulinum toxin A injections, augmentation cystoplasty, sacral nerve stimulation and catheterisation.",
  alternates: { canonical: `${SITE_URL}/department/urology/urge-urine-leakage-unable-to-get-to-toilet-on-time` },
}

export default function page() {
  return (
    <Client/>
  )
}
