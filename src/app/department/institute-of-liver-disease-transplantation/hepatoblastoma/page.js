import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatoblastoma Treatment in Chennai | Hepatoblastoma Surgical Doctors in India",
  description: "Learn about hepatoblastoma, a rare liver cancer in children, including its causes, symptoms, stages, treatment options, and survival rates.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatoblastoma` },
}

export default function page() {
  return (
    <Client/>
  )
}
