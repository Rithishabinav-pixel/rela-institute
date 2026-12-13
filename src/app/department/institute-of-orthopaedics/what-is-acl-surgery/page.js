import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "What Is ACL Surgery? - Rela Hospital",
  description: "ACL surgery is a procedure involving the reconstruction of the damaged anterior cruciate ligament in the knee joint. The ACL provides stability to the knee,",
  alternates: { canonical: `${SITE_URL}/department/institute-of-orthopaedics/what-is-acl-surgery` },
}

export default function page() {
  return (
    <Client/>
  )
}
