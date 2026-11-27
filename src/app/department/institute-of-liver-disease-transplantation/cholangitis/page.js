import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Cholangitis - Rela Hospital",
  description: "Learn about cholangitis, inflammation of the bile duct system, including its types, causes, symptoms, risk factors, diagnosis, treatment and potential complications.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/cholangitis` },
}

export default function page() {
  return (
    <Client/>
  )
}
