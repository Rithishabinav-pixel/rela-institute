import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Crigler Najjar Syndrome - Rela Hospital",
  description: "Learn about Crigler-Najjar syndrome, a rare congenital bilirubin disorder in children, including its types, causes, symptoms, diagnosis and treatment options.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/crigler-najjar-syndrome` },
}

export default function page() {
  return (
    <Client/>
  )
}
