import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatitis C Treatment In India: Symptoms, Cause & Diagnosis",
  description: "Get treated for hepatitis c from the best liver hospital in India. Know hepatitis b causes, symptoms, and medication guidelines.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatitis-c` },
}

export default function page() {
  return (
    <Client/>
  )
}
