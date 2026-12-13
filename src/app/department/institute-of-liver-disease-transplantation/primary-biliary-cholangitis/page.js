import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Primary Biliary Cholangitis Treatment (Primary Biliary Cirrhosis)",
  description: "Primary biliary cholangitis is also known as primary biliary cirrhosis(PBC). Know symptoms, diagnosis and treatment options",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/primary-biliary-cholangitis` },
}

export default function page() {
  return (
    <Client/>
  )
}
