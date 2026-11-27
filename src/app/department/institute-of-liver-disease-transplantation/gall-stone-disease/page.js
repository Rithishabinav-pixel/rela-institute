import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Gallstone Disease - Rela Hospital",
  description: "Learn about gallstones (gallbladder stones), including their causes, types, symptoms, complications, diagnosis, surgical and nonsurgical treatment options, and prevention.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/gall-stone-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
