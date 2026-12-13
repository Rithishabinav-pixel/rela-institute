import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Domino Liver Transplant Treatment in India | Best Liver Surgeon in Chennai Dr. Mohamed Rela",
  description: "Dr. Mohamed Rela is best liver transplantation surgeon in Chennai, providing treatment for Domino Liver Transplantation in India. Rela Hospital is Foremost Medical Centre for all kinds of Liver treatments and liver transplantation surgeries.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/domino-liver-transplant` },
}

export default function page() {
  return (
    <Client/>
  )
}
