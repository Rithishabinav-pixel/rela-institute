import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Gallbladder Diseases - Rela Hospital",
  description: "Learn about the Hepatopancreatico Biliary (HPB) surgery division at Rela Hospital, which treats gallbladder, liver and pancreas disorders, including gallstone disease, gallbladder polyps and choledocholithiasis.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/gall-bladder-diseases` },
}

export default function page() {
  return (
    <Client/>
  )
}
