import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Cardiothoracic Anaesthesia Treatments & Procedures - Rela Hospital",
  description: "Learn about the treatments and procedures offered by the cardiothoracic anaesthesia team at Dr. Rela Institute, including cardiothoracic surgery such as coronary artery bypass grafting and heart valve repair, and interventional cardiology procedures such as coronary angioplasty and pacemaker insertion.",
  alternates: { canonical: `${SITE_URL}/department/cardiothoracic-anaesthesia/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
