import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Redo Sternotomy / Redo Cardiac & Thoracic Procedures - Rela Hospital",
  description: "If a patient has to undergo the same procedure after few years of the surgery, then it is termed as Redo. Learn about Redo Sternotomy and Redo Cardiac & Thoracic Procedures at Rela Hospital.",
  alternates: { canonical: `${SITE_URL}/department/cardiothoracic-and-vascular-surgery/redo-sternotomy-redo-cardiac-thoracic-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
