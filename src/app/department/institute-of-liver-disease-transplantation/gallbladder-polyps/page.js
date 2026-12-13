import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Gallbladder Polyp Treatment: Symptoms, Causes & Diagnosis",
  description: "Know causes, symptoms & management of gallbladder polyp. Avail consult for treatment of multiple, small & tiny gallbladder polyps.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/gallbladder-polyps` },
}

export default function page() {
  return (
    <Client/>
  )
}
