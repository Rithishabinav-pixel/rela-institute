import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Uro-Gynecology - Rela Hospital",
  description: "Some women have urinary problems like leakage of urine while coughing, sneezing and inability to control urine. Tape procedures are usually done for urinary",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/uro-gynecology` },
}

export default function page() {
  return (
    <Client/>
  )
}
