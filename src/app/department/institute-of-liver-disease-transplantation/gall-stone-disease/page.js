import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Gallbladder Stone Treatment: Gallstone Removal & Surgery",
  description: "Know causes & reasons of gallbladder stones, different types of gallstones and operation cost. Avail consult with us on gallbladder stone pain",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/gall-stone-disease` },
}

export default function page() {
  return (
    <Client/>
  )
}
