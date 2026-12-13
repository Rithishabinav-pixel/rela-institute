import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "In Vitro Fertilization (IVF) Treatment - Rela Hospital",
  description: "In Vitro Fertilization or IVF is recommended if the expert doctor rules out the possibility of conception through natural or IUI procedures. The very popular,",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/in-vitro-fertilization-ivf-treatment` },
}

export default function page() {
  return (
    <Client/>
  )
}
