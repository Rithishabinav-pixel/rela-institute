import React from 'react'
import AclsClient from './AclsClient'
import { canonicalUrl } from '@/lib/seo'

export const metadata = {
  title: "BLS and ACLS Training in Chennai | Rela Hospital",
  description: "Register for AHA BLS and ACLS training in Chennai at Rela Hospital, Chromepet. Take either course or both, and contact us for dates.",
  alternates: { canonical: canonicalUrl('/aha-acls-and-bls-programs') },
}

export default function page() {
  return (
   <>
   <AclsClient/>
   </>
  )
}
