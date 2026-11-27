import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Liver Cancer - Rela Hospital",
  description: "Learn about liver cancer at Rela Hospital, including its types, symptoms, causes, risk factors, diagnosis, treatment options and prevention measures.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/liver-cancer` },
}

export default function page() {
  return (
    <Client/>
  )
}
