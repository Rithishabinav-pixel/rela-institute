import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Treatments and Procedures in Bariatric And Metabolic Surgery | Dr. Rela Hospital, Chennai",
  description: "The study of bariatrics is a highly advanced and sophisticated discipline of medicine dealing with a wide range of surgical procedures, aimed at losing weight by making necessary changes in the human digestive system.",
  alternates: { canonical: `${SITE_URL}/department/bariatric-metabolic-surgery/treatments-and-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
