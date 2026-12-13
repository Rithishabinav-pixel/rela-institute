import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Understanding Endoscopic Ultrasound (EUS)",
  description: "Learn about Endoscopic Ultrasound, an advanced minimally invasive procedure used to diagnose and treat pancreatic, liver, and digestive diseases.",
  alternates: { canonical: `${SITE_URL}/department/hepatology-medical-gastroenterology/understanding-endoscopic-ultrasound-eus` },
}

export default function page() {
  return (
    <Client/>
  )
}
