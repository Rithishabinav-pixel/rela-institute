import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Best Cholangitis Treatment: Symptoms, Causes & Diagnosis",
  description: "We provide high quality treatment for all types of cholongitis; includes primary sclerosing & biliary cholangitis, ascending & pyogenic cholangitis",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/cholangitis` },
}

export default function page() {
  return (
    <Client/>
  )
}
