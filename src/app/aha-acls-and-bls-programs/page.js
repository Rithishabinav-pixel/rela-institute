import React from 'react'
import AclsClient from './AclsClient'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "AHA ACLS & BLS Certification Programmes - Rela Hospital",
  description: "Register for AHA ACLS and BLS certification programmes at Rela Hospital to build life-saving emergency and cardiac life support skills.",
  alternates: { canonical: canonicalUrl('/aha-acls-and-bls-programs') },
}

export default function page() {
  return (
   <>
   <AclsClient/>
   </>
  )
}
