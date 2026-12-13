import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Uterine Transplants (UTx) - Rela Hospital",
  description: "Uterine Transplantation is a very recent breakthrough in the world of reproductive medicine and organ transplant, a boon for those girls who have not attained",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/uterine-transplants-utx` },
}

export default function page() {
  return (
    <Client/>
  )
}
