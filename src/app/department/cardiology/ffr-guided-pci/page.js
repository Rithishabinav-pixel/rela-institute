import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "FFR Guided PCI - Rela Hospital",
  description: "Fractional Flow Reserve Percutaneous Coronary Intervention helps in ascertaining the pressure differences in case of coronary artery stenosis. It gives a fair",
  alternates: { canonical: `${SITE_URL}/department/cardiology/ffr-guided-pci` },
}

export default function page() {
  return (
    <Client/>
  )
}
