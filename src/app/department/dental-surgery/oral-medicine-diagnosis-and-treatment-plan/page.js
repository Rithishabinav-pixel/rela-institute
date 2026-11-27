import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Oral Medicine – Diagnosis and Treatment Plan - Rela Hospital",
  description: "Rela Hospital's dental team provides expert diagnosis and treatment planning using diagnostic equipment such as Radio Visuogram (RVG), Digital OPG and CT scan.",
  alternates: { canonical: `${SITE_URL}/department/dental-surgery/oral-medicine-diagnosis-and-treatment-plan` },
}

export default function page() {
  return (
    <Client/>
  )
}
