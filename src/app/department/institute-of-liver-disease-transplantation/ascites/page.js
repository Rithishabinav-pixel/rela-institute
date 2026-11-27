import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ascites - Rela Hospital",
  description: "Learn about ascites, the build-up of fluid in the abdominal cavity usually caused by liver cirrhosis, including its risk factors, causes, symptoms, diagnosis, treatment and complications.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/ascites` },
}

export default function page() {
  return (
    <Client/>
  )
}
