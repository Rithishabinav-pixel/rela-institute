import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Difficulties In Passing Urine In Males - Rela Hospital",
  description: "Learn about the causes and forms of difficulties in passing urine in males, including hesitancy, poor stream, terminal dribbling, post void dribble and urinary retention.",
  alternates: { canonical: `${SITE_URL}/department/urology/difficulties-in-passing-urine-in-males` },
}

export default function page() {
  return (
    <Client/>
  )
}
