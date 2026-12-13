import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Balloon Pulmonary/ Aortic Valvuloplasty - Rela Hospital",
  description: "Balloon Pulmonary or Aortic Valvuloplasty is a technique to cure congenital pulmonary stenosis in which the pulmonary valve fails to open completely. As a",
  alternates: { canonical: `${SITE_URL}/department/cardiology/balloon-pulmonary-aortic-valvuloplasty` },
}

export default function page() {
  return (
    <Client/>
  )
}
