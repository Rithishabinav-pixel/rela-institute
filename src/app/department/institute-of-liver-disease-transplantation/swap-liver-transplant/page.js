import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Swap Liver Transplantation in Chennai | Liver Transplant Hospital in India",
  description: "Dr. Rela Institute is top Liver Transplant Hospital in Chennai having a finest team of liver transplant surgeons who provide different types of liver transplants including Swap Liver Transplantation in Chennai.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/swap-liver-transplant` },
}

export default function page() {
  return (
    <Client/>
  )
}
