import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Understanding Endoscopic Ultrasound (EUS) - Rela Hospital",
  description: "Learn about Endoscopic Ultrasound (EUS), an advanced procedure that combines endoscopy and ultrasound to diagnose and treat pancreatic, liver, bile duct and other digestive-system conditions at Dr. Rela Institute & Medical Centre.",
  alternates: { canonical: `${SITE_URL}/department/hepatology-medical-gastroenterology/understanding-endoscopic-ultrasound-eus` },
}

export default function page() {
  return (
    <Client/>
  )
}
