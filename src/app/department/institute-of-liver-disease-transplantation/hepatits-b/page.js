import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatitis B - Rela Hospital",
  description: "Learn about Hepatitis B at Rela Hospital, including its causes, symptoms, risk factors, types of hepatitis, diagnosis, treatment, complications and prevention.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatits-b` },
}

export default function page() {
  return (
    <Client/>
  )
}
