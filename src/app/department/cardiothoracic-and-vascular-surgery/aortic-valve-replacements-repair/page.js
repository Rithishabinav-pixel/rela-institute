import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Aortic Valve Replacements/ Repair - Rela Hospital",
  description: "The aortic valve is located between the left ventricle and the aorta, and its primary function is to allow blood flow from the heart to the rest of the body",
  alternates: { canonical: `${SITE_URL}/department/cardiothoracic-and-vascular-surgery/aortic-valve-replacements-repair` },
}

export default function page() {
  return (
    <Client/>
  )
}
