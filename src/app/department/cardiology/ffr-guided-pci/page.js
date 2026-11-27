import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "FFR Guided PCI - Rela Hospital",
  description: "Learn about FFR Guided PCI at Rela Hospital, a procedure that uses a pressure-sensing catheter to measure the severity of a coronary artery blockage and determine whether it is restricting blood flow to the heart muscle.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/ffr-guided-pci` },
}

export default function page() {
  return (
    <Client/>
  )
}
