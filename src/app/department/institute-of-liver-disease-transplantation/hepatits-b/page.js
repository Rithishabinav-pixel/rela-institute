import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Hepatitis B: Symptoms, Causes, and Treatment",
  description: "Get treated for hepatitis b from the best liver hospital in India. Know the hepatitis b causes, symptoms, and prevention techniques.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/hepatits-b` },
}

export default function page() {
  return (
    <Client/>
  )
}
