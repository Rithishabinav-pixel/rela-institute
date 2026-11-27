import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Primary Biliary Cholangitis - Rela Hospital",
  description: "Understand primary biliary cholangitis (PBC), a progressive autoimmune liver disease that damages the bile ducts, including its stages, symptoms, causes, diagnosis, and treatment.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/primary-biliary-cholangitis` },
}

export default function page() {
  return (
    <Client/>
  )
}
