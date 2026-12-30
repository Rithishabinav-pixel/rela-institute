import React from 'react'
import Client from './Client'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "Treatments And Procedures - Rela Hospital",
  description: "Our gastroenterology specialists at Rela Institute treat digestive health disorders affecting the gallbladder, liver, small intestine and other parts of the digestive system.",
  alternates: { canonical: canonicalUrl('/department/hepatology-medical-gastroenterology/treatments-and-procedures') },
}

export default function page() {
  return (
    <Client/>
  )
}
