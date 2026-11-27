import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatitis C - Rela Hospital",
  description: "Learn about Hepatitis C at Rela Hospital, including its causes, symptoms, types, risk factors, complications, diagnosis, treatment and prevention.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatitis-c` },
}

export default function page() {
  return (
    <Client/>
  )
}
