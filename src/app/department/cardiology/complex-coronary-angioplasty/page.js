import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Complex Coronary Angioplasty - Rela Hospital",
  description: "Complex Coronary Angioplasty with Advanced Imaging Technology (IVUS & OCT)The cardiac procedures have undergone major technological advancements in the",
  alternates: { canonical: `${SITE_URL}/department/cardiology/complex-coronary-angioplasty` },
}

export default function page() {
  return (
    <Client/>
  )
}
