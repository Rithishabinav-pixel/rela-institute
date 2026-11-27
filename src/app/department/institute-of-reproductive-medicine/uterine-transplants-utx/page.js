import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Uterine Transplants (UTx) - Rela Hospital",
  description: "Learn about uterine transplantation (UTx) at Rela Hospital, a treatment option for women with absolute uterine factor infertility such as MRKH syndrome, including candidacy, the donor and transplant program, and alternatives like adoption and surrogacy.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/uterine-transplants-utx` },
}

export default function page() {
  return (
    <Client/>
  )
}
