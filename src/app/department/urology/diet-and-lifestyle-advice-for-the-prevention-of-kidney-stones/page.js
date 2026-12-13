import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Diet and lifestyle advice for the prevention of kidney stones - Rela Hospital",
  description: "The function of the kidney is to excrete waste products in the urine from your body. These waste products are in the form of salts like creatinine, sodium,",
  alternates: { canonical: `${SITE_URL}/department/urology/diet-and-lifestyle-advice-for-the-prevention-of-kidney-stones` },
}

export default function page() {
  return (
    <Client/>
  )
}
