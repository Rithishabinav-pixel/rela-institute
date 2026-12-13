import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Living Donor Liver Transplantation in Chennai | Liver Transplantation in India",
  description: "Living Donor Liver Transplantation is the most common form of liver transplantation in India and the Eastern world. Prof. Mohamed Rela is the best liver transplantation surgeon in Chennai who heads the liver specialist team at Dr Rela Institute, India.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/living-donor-liver-transplantation` },
}

export default function page() {
  return (
    <Client/>
  )
}
