import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Intrauterine Insemination (IUI) - Rela Hospital",
  description: "Learn about Intrauterine Insemination (IUI), a simple fertility procedure for couples with healthy fallopian tubes, including the IUI procedure, who needs it, and success rates.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-reproductive-medicine/intrauterine-insemination-iui-treatment` },
}

export default function page() {
  return (
    <Client/>
  )
}
