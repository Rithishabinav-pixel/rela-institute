import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "In Vitro Fertilization (IVF) - Rela Hospital",
  description: "Learn about In Vitro Fertilization (IVF), the IVF procedure, who needs it for male and female infertility, and its success rate.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/in-vitro-fertilization-ivf-treatment` },
}

export default function page() {
  return (
    <Client/>
  )
}
